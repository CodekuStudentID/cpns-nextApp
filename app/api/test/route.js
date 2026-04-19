import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("blog_db");
    
    return NextResponse.json({ message: "Koneksi Lokal Berhasil!" });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}