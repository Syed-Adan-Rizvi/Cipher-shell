import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import FileModel from "@/models/File";
import cloudinary from "@/lib/cloudinary";

// GET: User ki saari files fetch karna
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const files = await FileModel.find({ ownerId: session.user.id }).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, files });
  } catch (error) {
    console.error("Files fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch files" }, { status: 500 });
  }
}

// DELETE: File ko Cloudinary aur DB dono se hatana
export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const fileId = searchParams.get("id");

    if (!fileId) return NextResponse.json({ error: "File ID required" }, { status: 400 });

    await dbConnect();
    const file = await FileModel.findById(fileId);

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    if (file.ownerId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    // Cloudinary se delete karo
    try {
      await cloudinary.uploader.destroy(file.cloudinaryPublicId, { resource_type: "raw" });
      console.log("Deleted from Cloudinary:", file.cloudinaryPublicId);
    } catch (cloudErr) {
      // Cloudinary delete fail ho toh bhi DB se hatao
      console.error("Cloudinary delete warning:", cloudErr.message);
    }

    // DB se delete karo
    await FileModel.findByIdAndDelete(fileId);

    return NextResponse.json({ success: true, message: "File vault se hata di gayi" });

  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ error: "Failed to delete file" }, { status: 500 });
  }
}
