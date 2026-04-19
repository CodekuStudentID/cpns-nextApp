"use client";
import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  LogOut,
  ExternalLink
} from "lucide-react";

export default function Dashboard() {
  const [menu, setMenu] = useState("dashboard");
  const [posts, setPosts] = useState([]);

  // 🔥 FETCH DATA DARI API
  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/posts");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLogout = () => {
    alert("Logout dummy");
  };

  const handleViewWebsite = () => {
    window.open("/", "_blank");
  };

  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between p-6">
        <div>
          <h1 className="text-2xl font-bold mb-10">
            Admin<span className="text-blue-500">Panel</span>
          </h1>

          <nav className="space-y-4">
            <button onClick={() => setMenu("dashboard")} className="flex gap-3">
              <LayoutDashboard size={18}/> Dashboard
            </button>

            <button onClick={() => setMenu("artikel")} className="flex gap-3">
              <FileText size={18}/> Data Artikel
            </button>

            <button onClick={() => setMenu("tambah")} className="flex gap-3">
              <PlusCircle size={18}/> Tambah Artikel
            </button>

            <button onClick={handleViewWebsite} className="flex gap-3 text-green-400">
              <ExternalLink size={18}/> Lihat Website
            </button>
          </nav>
        </div>

        <button onClick={handleLogout} className="flex gap-3 text-red-400">
          <LogOut size={18}/> Logout
        </button>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-8">

        {/* DASHBOARD */}
        {menu === "dashboard" && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

            <div className="grid grid-cols-3 gap-6">
              <Card title="Total Artikel" value={posts.length} />
              <Card title="User" value="1,200" />
              <Card title="Visitor" value="8,000" />
            </div>
          </div>
        )}

        {/* DATA TABLE */}
        {menu === "artikel" && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Data Artikel</h2>

            <table className="w-full bg-white rounded-xl shadow">
              <thead className="bg-slate-200">
                <tr>
                  <th className="p-3 text-left">Judul</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="p-3">{item.judul}</td>
                    <td>{new Date(item.tanggal).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* FORM TAMBAH */}
        {menu === "tambah" && <TambahArtikel refresh={fetchPosts} />}

      </main>
    </div>
  );
}

/* ===================== */
/* CARD COMPONENT */
/* ===================== */
function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h4 className="text-slate-500">{title}</h4>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

/* ===================== */
/* FORM TAMBAH ARTIKEL */
/* ===================== */
function TambahArtikel({ refresh }) {
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          judul,
          isi
        })
      });

      const data = await res.json();
      alert(data.pesan);

      setJudul("");
      setIsi("");
      refresh(); // 🔥 refresh table
    } catch (err) {
      alert("Error bro");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Tambah Artikel</h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
        <input
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          placeholder="Judul"
          className="w-full border p-3 rounded"
        />

        <textarea
          value={isi}
          onChange={(e) => setIsi(e.target.value)}
          placeholder="Isi Artikel"
          className="w-full border p-3 rounded h-40"
        />

        <button
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          {loading ? "Loading..." : "Simpan"}
        </button>
      </form>
    </div>
  );
}