"use client";

import React, { useState, useEffect } from 'react';

// Fungsi helper untuk generate slug
const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '') // Hapus karakter non-huruf/angka kecuali spasi
    .replace(/ +/g, '-');    // Ganti spasi dengan dash (-)
};

export default function FormArtikel() {
  const [judul, setJudul] = useState('');
  const [slug, setSlug] = useState('');
  const [isi, setIsi] = useState('');
  const [author, setAuthor] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('CPNS'); // Default value
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Default hari ini
  const [loading, setLoading] = useState(false);

  // Auto-generate slug setiap kali judul berubah
  useEffect(() => {
    setSlug(generateSlug(judul));
  }, [judul]);

  // ... (Bagian generateSlug dan State tetap sama seperti sebelumnya)

// TAMBAHKAN 'async' di sini 👇
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  const payload = { 
    title: judul, 
    slug: slug, 
    content: isi, 
    author: author, 
    image: image,    // Pastikan ini sudah masuk juga ya!
    category: category, 
    date: date 
  };

  try {
    const response = await fetch('/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // Baris 81 yang tadinya error sekarang jadi aman karena ada 'async' di atas
    const data = await response.json(); 

    if (response.ok) {
      alert("Berhasil: " + data.pesan);
      setJudul('');
      setIsi('');
      setAuthor('');
      setImage('');
    } else {
      alert("Gagal: " + data.pesan);
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Terjadi kesalahan koneksi.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Tambah Artikel</h2>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg space-y-5 border border-gray-100">
        
        {/* Input Judul */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Artikel</label>
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Contoh: Cara Lolos Tes CPNS 2026"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            required
          />
        </div>

        {/* Input Slug (Read-only / Auto-generated) */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Slug (URL)</label>
          <input
            type="text"
            value={slug}
            readOnly
            className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-500 italic"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Input Author */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Penulis</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Nama Penulis"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Input Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Kategori</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="CPNS">CPNS</option>
              <option value="BUMN">BUMN</option>
              <option value="KARIR">KARIR</option>
            </select>
          </div>
        </div>

        {/* Input Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Tanggal Publikasi</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Input Isi Artikel */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Isi Artikel</label>
          <textarea
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            placeholder="Tulis konten artikel di sini..."
            className="w-full border border-gray-300 p-3 rounded-lg h-48 focus:ring-2 focus:ring-blue-500 outline-none transition"
            required
          />
        </div>

        {/* --- INPUT GAMBAR UNTUK FORM TAMBAH --- */}
<div>
  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">URL Gambar Sampul</label>
  <div className="flex gap-4 items-center">
    <input 
      type="text" 
      placeholder="URL Gambar (https://...)"
      placeholder="Tempel link gambar di sini (Unsplash/Pexels)..."
      className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
      value={image} // Pakai state image biasa
      onChange={(e) => setImage(e.target.value)}
    />
    
    {/* Preview Gambar jika URL diisi */}
    {image && (
      <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white shadow-md">
        <img src={image} alt="Preview" className="w-full h-full object-cover" />
      </div>
    )}
  </div>
</div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 rounded-lg font-bold text-white transition-all ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg"
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Menyimpan...
            </span>
          ) : "Publish Artikel"}
        </button>
      </form>
    </div>
  );
}