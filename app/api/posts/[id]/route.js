import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

/* --- UPDATE (Ubah Artikel) --- */
export async function PUT(request, { params }) {
  try {
    const { id } = await params; 

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json(
        { pesan: `ID tidak valid. Diterima: ${id}` }, 
        { status: 400 }
      );
    }

    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("blog_db");

    const res = await db.collection("posts").updateOne(
      { _id: new ObjectId(id) },
      { 
        $set: { 
          title: body.title,
          slug: body.slug,
          content: body.content,
          author: body.author,
          category: body.category,
          date: body.date ? new Date(body.date) : new Date(),
          image: body.image
        } 
      }
    );

    if (res.matchedCount === 0) {
      return NextResponse.json({ pesan: "Data tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ pesan: "Berhasil diperbarui!" });
  } catch (error) {
    console.error("EROR API PUT:", error);
    return NextResponse.json({ pesan: "Gagal", error: error.message }, { status: 500 });
  }
}

/* --- DELETE (Hapus Artikel) --- */
export async function DELETE(request, { params }) {
  try {
    const { id } = await params; // Jangan lupa di-await juga di sini
    
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ pesan: "ID tidak valid" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("blog_db");

    const res = await db.collection("posts").deleteOne({ _id: new ObjectId(id) });

    if (res.deletedCount === 0) {
      return NextResponse.json({ pesan: "Data gagal dihapus" }, { status: 404 });
    }

    return NextResponse.json({ pesan: "Berhasil dihapus!" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}