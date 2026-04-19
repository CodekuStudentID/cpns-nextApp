"use client";
import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  // ✅ tambahan logic
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const dummyUser = {
      email: "admin@gmail.com",
      password: "123456"
    };

    if (!email || !password) {
      return setError("Email dan password wajib diisi");
    }

    if (email === dummyUser.email && password === dummyUser.password) {
      localStorage.setItem("isLogin", "true");
      localStorage.setItem("user", JSON.stringify({ email }));

      router.push("/dashboard/tables");
    } else {
      setError("Email atau password salah");
    }
  };

  return (
    <div className="min-h-screen flex">
      
      {/* LEFT SIDE (Branding / Hero) */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 to-slate-900 text-white items-center justify-center p-12">
        <div className="max-w-md space-y-6">
          <h1 className="text-5xl font-black leading-tight">
            Portal<span className="text-blue-300">Karir</span>
          </h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Temukan peluang terbaik CPNS, BUMN, dan Karir Swasta dalam satu platform terintegrasi.
          </p>

          <div className="space-y-4 pt-6">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
              ✔ Update lowongan real-time
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
              ✔ Panduan seleksi lengkap
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
              ✔ Gratis & terpercaya
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (FORM) */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6">
        <div className="w-full max-w-md space-y-8">

          {/* Title */}
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              Masuk ke Akun
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Silakan login untuk melanjutkan
              <br />
              <span className="font-semibold">
                Dummy: admin@gmail.com / 123456
              </span>
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* EMAIL */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-200 rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400"
              >
                {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
              </button>
            </div>

            {/* REMEMBER */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" />
                Ingat saya
              </label>
              <a href="#" className="text-blue-600 font-medium hover:underline">
                Lupa password?
              </a>
            </div>

            {/* BUTTON */}
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">
              MASUK
            </button>

            {/* OR */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-[1px] bg-slate-200"></div>
              <span className="text-sm text-slate-400">atau</span>
              <div className="flex-1 h-[1px] bg-slate-200"></div>
            </div>

            {/* GOOGLE LOGIN */}
            <button
              type="button"
              className="w-full border border-slate-200 py-3 rounded-xl font-medium hover:bg-slate-50 transition"
            >
              Masuk dengan Google
            </button>
          </form>

          {/* REGISTER */}
          <p className="text-sm text-center text-slate-500">
            Belum punya akun?{" "}
            <a href="#" className="text-blue-600 font-semibold hover:underline">
              Daftar sekarang
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}