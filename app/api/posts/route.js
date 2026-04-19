import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server"; 

export async function POST(request) {
  try {
    const client = await clientPromise;
    const db = client.db("blog_db");
    const body = await request.json();

    // Mapping data dari frontend ke database
    const res = await db.collection("posts").insertOne({
      title: body.title,
      image: body.image,       
      slug: body.slug,         
      content: body.content,   
      author: body.author,     
      category: body.category, 
      date: new Date(body.date), // Mengubah string tanggal menjadi format Date object
      createdAt: new Date()      // Timestamp audit
    });

    return NextResponse.json({ 
      pesan: "Artikel berhasil dipublish!", 
      id: res.insertedId 
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ pesan: "Gagal menyimpan data", error: error.message }, { status: 500 });
  }
}

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db("blog_db");

        const data = await db.collection("posts").find({}).sort({ tanggal: -1 }).toArray();
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({error: error.message}, {status: 500});
    }
}