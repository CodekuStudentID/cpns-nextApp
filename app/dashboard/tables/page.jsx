"use client";
import React, { useEffect, useState } from 'react';

export default function AdvancedPostTable() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentEditPost, setCurrentEditPost] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  
  // State untuk Filter & Pagination
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/posts');
      const data = await response.json();
      setPosts(data);
      setFilteredPosts(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
  // Konfirmasi ke user agar tidak sengaja terhapus
  const confirmed = confirm(`Apakah Anda yakin ingin menghapus artikel: "${title}"?`);
  
  if (confirmed) {
    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Update state lokal agar baris data langsung hilang dari tabel
        setPosts(posts.filter(post => post._id !== id));
        alert("Artikel berhasil dihapus!");
      } else {
        const errorData = await response.json();
        alert("Gagal menghapus: " + errorData.error);
      }
    } catch (error) {
      console.error("Error delete:", error);
      alert("Terjadi kesalahan koneksi.");
    }
  }
};


// 1. Fungsi saat tombol edit di tabel diklik
const openEditModal = (post) => {
  setCurrentEditPost({ ...post }); // Masukkan data baris ke state modal
  setIsEditModalOpen(true);
};

const handleUpdate = async (e) => {
  e.preventDefault();
  setUpdateLoading(true);

  // Payload disesuaikan dengan struktur POST
  const payload = {
    title: currentEditPost.title, 
    slug: currentEditPost.slug,
    content: currentEditPost.content,
    author: currentEditPost.author,
    category: currentEditPost.category,
    date: currentEditPost.date,
    image: currentEditPost.image
  };

  try {
    const response = await fetch(`/api/posts/${currentEditPost._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      alert("Artikel berhasil diperbarui!");
      setIsEditModalOpen(false);
      await fetchPosts(); // Refresh tabel setelah update sukses
    } else {
      const err = await response.json();
      alert("Gagal: " + err.pesan);
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Terjadi kesalahan koneksi.");
  } finally {
    setUpdateLoading(false);
  }
};
  useEffect(() => { fetchPosts(); }, []);

  // Logika Filtering
  useEffect(() => {
    let result = posts.filter(post => 
      (post.title || post.judul || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (categoryFilter !== 'All') {
      result = result.filter(post => post.category === categoryFilter);
    }

    setFilteredPosts(result);
    setCurrentPage(1); // Reset ke hal 1 saat filter berubah
  }, [searchTerm, categoryFilter, posts]);

  // Logika Pagination
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredPosts.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredPosts.length / rowsPerPage);

  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'CPNS': return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case 'BUMN': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'KARIR': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        
        {/* HEADER & FILTER SECTION */}
        <div className="p-6 border-b border-slate-100 bg-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">Content Manager</h1>
              <p className="text-slate-500 text-sm">Kelola artikel portal karir anda</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              {/* Search Bar */}
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Cari judul..." 
                  className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 w-64 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="w-4 h-4 absolute left-3 top-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </div>

              {/* Category Filter */}
              <select 
                className="bg-slate-100 border-none rounded-xl py-2 px-4 text-sm font-medium text-slate-600 focus:ring-2 focus:ring-blue-500"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">Semua Kategori</option>
                <option value="CPNS">CPNS</option>
                <option value="BUMN">BUMN</option>
                <option value="KARIR">KARIR</option>
              </select>

              {/* Row Count */}
              <select 
                className="bg-blue-50 border-none rounded-xl py-2 px-4 text-sm font-bold text-blue-600 focus:ring-2 focus:ring-blue-500"
                value={rowsPerPage}
                onChange={(e) => setRowsPerPage(Number(e.target.value))}
              >
                {[10, 25, 50, 100].map(n => <option key={n} value={n}>Show {n}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 uppercase text-[11px] font-bold tracking-widest bg-slate-50/50">
                <th className="px-6 py-4">Artikel</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Info Penulis</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan="5" className="p-20 text-center text-slate-400">Memuat data...</td></tr>
              ) : currentRows.map((post) => (
                <tr key={post._id} className="hover:bg-blue-50/50 transition-all group">
                  <td className="px-6 py-4">
                    <div className="text-slate-800 font-bold group-hover:text-blue-600 transition-colors">{post.title || post.judul}</div>
                    <div className="text-xs text-slate-400 font-mono italic">/{post.slug}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border ${getCategoryColor(post.category)}`}>
                      {post.category || 'General'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                        {(post.author || "A").charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-slate-600">{post.author || "Admin"}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                    {new Date(post.date || post.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                    <button 
                    title="Edit" 
                    onClick={() => openEditModal(post)} // Panggil fungsi open modal
                    className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
                    >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                    </svg>
                    </button>
                      <button 
                        title="Hapus" 
                        onClick={() => handleDelete(post._id, post.title || post.judul)} // Panggil fungsi di sini
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all focus:ring-2 focus:ring-red-200"
                        >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

{isEditModalOpen && currentEditPost && (
  <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200 border border-white/20">
      
      {/* Header Modal */}
      <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">Edit Artikel</h3>
          <p className="text-slate-500 text-sm">Sesuaikan informasi konten anda</p>
        </div>
        <button onClick={() => setIsEditModalOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-slate-200 text-slate-400 hover:text-red-500 transition-all">✕</button>
      </div>
      
      <form onSubmit={handleUpdate} className="p-8 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
        
        {/* Row 1: Judul */}
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Judul Artikel</label>
          <input 
            type="text"
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700"
            value={currentEditPost.title || currentEditPost.judul}
            onChange={(e) => setCurrentEditPost({...currentEditPost, title: e.target.value, judul: e.target.value})}
            required
          />
        </div>

        {/* Row 2: Slug (Read Only di Edit biasanya lebih aman) */}
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Slug (URL)</label>
          <input 
            type="text"
            className="w-full bg-slate-100 border border-slate-200 rounded-2xl p-4 text-slate-400 font-mono text-sm cursor-not-allowed"
            value={currentEditPost.slug}
            readOnly
          />
        </div>

        {/* Row 3: Author & Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Penulis</label>
            <input 
              type="text"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
              value={currentEditPost.author}
              onChange={(e) => setCurrentEditPost({...currentEditPost, author: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Kategori</label>
            <select 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
              value={currentEditPost.category}
              onChange={(e) => setCurrentEditPost({...currentEditPost, category: e.target.value})}
            >
              <option value="CPNS">CPNS</option>
              <option value="BUMN">BUMN</option>
              <option value="KARIR">KARIR</option>
            </select>
          </div>
        </div>

        {/* Row 4: Date */}
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Tanggal Publikasi</label>
          <input 
            type="date"
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
            value={currentEditPost.date ? currentEditPost.date.split('T')[0] : ""}
            onChange={(e) => setCurrentEditPost({...currentEditPost, date: e.target.value})}
          />
        </div>

        {/* Row 5: Content */}
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Isi Konten</label>
          <textarea 
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 h-44 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all resize-none"
            value={currentEditPost.content || currentEditPost.isi}
            onChange={(e) => setCurrentEditPost({...currentEditPost, content: e.target.value, isi: e.target.value})}
            required
          />
        </div>


        {/* --- INPUT GAMBAR UNTUK MODAL EDIT --- */}
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">URL Gambar Sampul</label>
            <div className="flex gap-4 items-center">
              <input 
                type="text"
                className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                value={currentEditPost.image || ""}
                onChange={(e) => setCurrentEditPost({...currentEditPost, image: e.target.value})}
              />
              {currentEditPost.image && (
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white shadow-md">
                  <img src={currentEditPost.image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <button 
            type="button"
            onClick={() => setIsEditModalOpen(false)}
            className="flex-1 py-4 border border-slate-200 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 transition-all hover:text-slate-700"
          >
            Batal
          </button>
          <button 
            type="submit"
            disabled={updateLoading}
            className="flex-[2] py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl font-black text-white hover:from-blue-700 hover:to-indigo-700 shadow-xl shadow-blue-200 disabled:opacity-50 transition-all active:scale-[0.98]"
          >
            {updateLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memperbarui...
              </span>
            ) : "Simpan Perubahan Konten"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}
        {/* PAGINATION FOOTER */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-500 font-medium">
            Showing <span className="text-slate-800 font-bold">{indexOfFirstRow + 1}</span> to <span className="text-slate-800 font-bold">{Math.min(indexOfLastRow, filteredPosts.length)}</span> of <span className="text-slate-800 font-bold">{filteredPosts.length}</span> entries
          </div>
          
          <div className="flex gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-all"
            >
              Previous
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${currentPage === i + 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                {i + 1}
              </button>
            ))}
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-all"
            >
              Next
            </button>
          </div>
          
      <button className='px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-all'>
        <a href="/dashboard/forms">Buat Postingan</a>
      </button>
        </div>
      </div>
    </div>
  );
}