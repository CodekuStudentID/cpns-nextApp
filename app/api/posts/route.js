import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server"; 

/* 1. Menentukan fungsi sebagai API POST (untuk mengirim/membuat data baru) */
/* 'request' adalah objek yang membawa data kiriman dari frontend/browser */
export async function POST(request) {
  
  /* 2. Menunggu koneksi ke MongoDB siap digunakan */
  /* clientPromise diambil dari file lib/mongodb.js yang sudah kita buat tadi */
  const client = await clientPromise;

  /* 3. Menentukan database mana yang mau dipakai */
  /* Di sini kita pilih 'blog_db' yang sudah kamu buat di Compass */
  const db = client.db("blog_db");

  /* 4. Mengambil data mentah dari body request dan mengubahnya jadi objek JSON */
  /* Ini isinya adalah data yang kamu ketik di form (judul, isi, dll) */
  const body = await request.json();

  /* 5. Proses memasukkan data ke dalam collection (tabel) bernama 'posts' */
  /* insertOne adalah perintah MongoDB untuk menyimpan 1 dokumen saja */
  const res = await db.collection("posts").insertOne({
    judul: body.judul,      // Mengambil properti 'judul' dari body
    isi: body.isi,          // Mengambil properti 'isi' dari body
    tanggal: new Date()     // Otomatis mencatat waktu saat data disimpan
  });

  /* 6. Mengirim respon balik ke browser bahwa proses sudah selesai */
  /* res.insertedId adalah ID unik (ObjectId) yang otomatis dibuat oleh MongoDB */
  return NextResponse.json({ 
    pesan: "Berhasil disimpan!", 
    id: res.insertedId 
  });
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