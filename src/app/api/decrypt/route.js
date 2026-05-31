import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import FileModel from "@/models/File";
import { decryptFile } from "@/lib/crypto";
import cloudinary from "@/lib/cloudinary";

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const fileId = searchParams.get("id");
    const mode = searchParams.get("mode"); // "decrypt" ya "raw"

    if (!fileId) return NextResponse.json({ error: "File ID required" }, { status: 400 });

    await dbConnect();
    const file = await FileModel.findById(fileId);

    if (!file) return NextResponse.json({ error: "File not found" }, { status: 404 });
    if (file.ownerId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized file access" }, { status: 403 });
    }

    // FIX: cloudinaryPublicId se fresh URL generate karo (stored URL pe depend mat karo)
    // Yeh sabse reliable tarika hai — Cloudinary SDK se signed URL
    const freshUrl = cloudinary.url(file.cloudinaryPublicId, {
      resource_type: "raw",
      secure: true,
      sign_url: true,           // ✅ Signed URL — private files bhi access ho sakti hain
      type: "upload",
    });

    console.log("Fetching from Cloudinary URL:", freshUrl);

    const response = await fetch(freshUrl);

    if (!response.ok) {
      console.error("Cloudinary fetch failed:", response.status, freshUrl);
      return NextResponse.json({
        error: `Storage fetch failed (${response.status}). File shayad Cloudinary par exist nahi karta.`,
      }, { status: 404 });
    }

    const arrayBuffer = await response.arrayBuffer();
    const encryptedBuffer = Buffer.from(arrayBuffer);

    // Raw encrypted file download (bina decrypt kiye)
    if (mode === "raw") {
      return new NextResponse(encryptedBuffer, {
        status: 200,
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Disposition": `attachment; filename="encrypted_${file.originalName}.enc"`,
        },
      });
    }

    // Default: Decrypt karke download
    const masterKey = process.env.ENCRYPTION_MASTER_KEY;
    if (!masterKey) {
      return NextResponse.json({ error: "Encryption key not configured" }, { status: 500 });
    }

    const decryptedBuffer = decryptFile(encryptedBuffer, masterKey);

    return new NextResponse(decryptedBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${file.originalName}"`,
      },
    });

  } catch (error) {
    console.error("Decrypt/Download Error:", error);
    return NextResponse.json({ error: "Failed: " + error.message }, { status: 500 });
  }
}
