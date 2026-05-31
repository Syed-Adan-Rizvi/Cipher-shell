import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import FileModel from "@/models/File";
import cloudinary from "@/lib/cloudinary";
import { encryptFile } from "@/lib/crypto";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const formData = await req.formData();
    const file = formData.get("file");
    const fileName = formData.get("fileName");
    const fileSize = formData.get("fileSize");

    if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });
    if (!fileName) return NextResponse.json({ error: "File name missing" }, { status: 400 });

    // File buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Encrypt
    const encryptedBuffer = encryptFile(buffer, process.env.ENCRYPTION_MASTER_KEY);

    // FIX 1: Spaces aur special chars hatao file naam se
    const safeFileName = fileName
      .replace(/\s+/g, "_")        // spaces → underscore
      .replace(/[^a-zA-Z0-9._-]/g, ""); // baaki special chars hatao

    // FIX 2: public_id mein hi folder likho (folder param alag mat do)
    // Yeh ensure karta hai file ZAROOR vault/ folder mein jaye
    const publicId = `vault/enc_${Date.now()}_${safeFileName}`;

    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          resource_type: "raw",
          public_id: publicId,        // ✅ folder yahan included hai
          // folder: "vault"           // ❌ yeh alag mat likho — conflict hota hai
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary upload error:", error);
            reject(error);
          } else {
            resolve(result);
          }
        }
      ).end(encryptedBuffer);
    });

    // FIX 3: Verify kar lo ke public_id sahi save hua
    console.log("Uploaded to Cloudinary:", {
      public_id: uploadResult.public_id,
      secure_url: uploadResult.secure_url,
    });

    // Database save
    await dbConnect();
    const newFile = await FileModel.create({
      ownerId: session.user.id,
      originalName: fileName,                    // original naam (spaces ke saath) — display ke liye
      cloudinaryUrl: uploadResult.secure_url,
      cloudinaryPublicId: uploadResult.public_id, // ✅ Cloudinary ka actual public_id
      fileSize: parseInt(fileSize),
    });

    return NextResponse.json({ success: true, file: newFile });

  } catch (error) {
    console.error("Upload Error:", error);
    return NextResponse.json({ error: "Failed: " + error.message }, { status: 500 });
  }
}
