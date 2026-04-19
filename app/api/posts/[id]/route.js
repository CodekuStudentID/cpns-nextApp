import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb"; // Import ini untuk mengubah string ID jadi objek MongoDB
import { NextResponse } from "next/server";

/* --- UPDATE (Ubah Artikel) --- */
export async function PUT(request, { params }) {
  try {
    const { id } = params; // Ambil ID dari URL
    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("blog_db");

    const res = await db.collection("posts").updateOne(
      { _id: new ObjectId(id) }, // Cari artikel berdasarkan ID ini
      { $set: { judul: body.judul, isi: body.isi } } // Update datanya
    );

    return NextResponse.json({ pesan: "Berhasil diubah!" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/* --- DELETE (Hapus Artikel) --- */
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const client = await clientPromise;
    const db = client.db("blog_db");

    await db.collection("posts").deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({ pesan: "Berhasil dihapus!" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}