import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Test from "@/models/Test";

export async function GET() {
  try {
    // 1. Database se connection establish karo
    await dbConnect();

    // 2. Test model mein ek dummy message save karo
    const newTestEntry = await Test.create({
      message: "Congratulations! MongoDB successfully connect ho gaya hai 🚀",
    });

    // 3. Agar sab theek raha toh success message aur data return karo
    return NextResponse.json(
      { 
        success: true, 
        message: "Database connection is working perfectly!",
        data: newTestEntry 
      }, 
      { status: 200 }
    );

  } catch (error) {
    // Agar koi error aaye (jaise password ghalat ho ya IP whitelist na ho)
    console.error("DB Connection Error:", error);
    return NextResponse.json(
      { 
        success: false, 
        error: "Database connect nahi hua. Apna .env.local aur MongoDB Atlas check karein.",
        details: error.message 
      }, 
      { status: 500 }
    );
  }
}