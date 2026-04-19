"use client";
import { useEffect, useState } from "react";

export default function ProfessionalBlog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/posts");
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center font-mono text-xs tracking-widest text-slate-400">
      LOADING_SYSTEM_RESOURCES...
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20">
      {/* Header Elegan */}
      <header className="py-20 px-6 border-b border-slate-200 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter mb-6">The Journal</h1>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.4em]">
              Global Career & Industry Intelligence
            </p>
            <span className="text-xs font-serif italic text-slate-400">
              Update: {new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
            </span>
          </div>
        </div>
      </header>

      {/* Grid Utama - Disederhanakan agar tidak meledak */}
      <main className="max-w-6xl mx-auto py-16 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
          {posts.map((post) => (
  <article key={post._id} className="flex flex-col group border border-slate-100 p-6 transition-all hover:border-slate-300">
    
    {/* 1. Image Section dengan Pengkondisian SVG */}
    <div className="relative aspect-[16/9] mb-6 bg-slate-50 overflow-hidden flex items-center justify-center">
      {post.image ? (
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        /* Placeholder SVG jika URL Kosong */
        <div className="flex flex-col items-center text-slate-300">
          <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[10px] font-mono tracking-widest uppercase">No Image Provided</span>
        </div>
      )}
      
      {/* Label Kategori - Tampil di pojok gambar */}
      <div className="absolute top-0 left-0 p-3">
        <span className="bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 shadow-lg">
          {post.category || "UNCATEGORIZED"}
        </span>
      </div>
    </div>

    {/* 2. Content Section */}
    <div className="flex flex-col flex-grow">
      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.2em] mb-3">
        {post.date ? new Date(post.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : "Recently"}
      </span>

      <h2 className="text-2xl font-serif font-bold leading-tight mb-4 group-hover:text-blue-700 transition-colors">
        {post.title}
      </h2>

      {/* Preview Content */}
      <p className="text-slate-600 text-sm leading-relaxed mb-8 line-clamp-3">
        {post.content || "Konten belum tersedia untuk publikasi ini. Silakan cek kembali nanti."}
      </p>

      {/* 3. Action Button Section */}
      <div className="mt-auto pt-6 border-t border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <div className="text-[10px] font-mono">
            <span className="text-slate-400 uppercase">Author:</span>
            <span className="ml-2 font-bold text-slate-800 uppercase tracking-tighter">{post.author || "Editorial Team"}</span>
          </div>
        </div>

        {/* Tombol Lihat Selengkapnya */}
        <a 
          href={`/blog/${post.slug}`}
          className="block w-full text-center py-4 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.3em] transition-all hover:bg-blue-700 active:scale-[0.98]"
        >
          Lihat Selengkapnya
        </a>
      </div>
    </div>
  </article>
))}
        </div>
      </main>

      {/* Footer Minimalist */}
      <footer className="mt-20 py-10 border-t border-slate-100 text-center">
        <p className="text-[10px] font-mono text-slate-300 uppercase tracking-[0.5em]">
          End of Journal — 2026
        </p>
      </footer>
    </div>
  );
}