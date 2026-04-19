"use client";
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Menu, 
  X, 
  Briefcase, 
  ChevronLeft, 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin
} from 'lucide-react';

const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 4a5 5 0 110 10 5 5 0 010-10zm6.5-.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
  </svg>
);

const TwitterIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.3 1.7-2.3-.8.5-1.7.8-2.6 1-1.5-1.6-4-1.7-5.6-.2-1 .9-1.5 2.3-1.2 3.6-3.3-.2-6.2-1.7-8.2-4.2-1.1 1.9-.5 4.3 1.2 5.5-.6 0-1.2-.2-1.7-.5 0 2 1.4 3.8 3.4 4.2-.6.2-1.2.2-1.8.1.5 1.7 2.1 2.9 4 2.9-1.5 1.2-3.3 1.8-5.2 1.8H2c1.9 1.2 4.2 1.9 6.6 1.9 7.9 0 12.2-6.6 12.2-12.2v-.6c.8-.5 1.5-1.2 2-2z"/>
  </svg>
);

const FacebookIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Data Slider Hero
  const slides = [
    {
      title: "CPNS 2026, Raih Karir Impian di Instansi Pemerintah",
      desc: "Persiapkan diri Anda untuk seleksi CPNS 2026 dengan informasi terupdate.",
      color: "from-blue-900/80 to-slate-900/80",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1600"
    },
    {
      title: "BUMN Memanggil Putra Putri Terbaik",
      desc: "Jadilah bagian dari transformasi ekonomi Indonesia melalui program Rekrutmen Bersama.",
      color: "from-indigo-900/80 to-slate-900/80",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600"
    },
    {
      title: "Langkah Strategis Menuju Karir Global",
      desc: "Temukan lowongan kerja di perusahaan teknologi dan startup multinasional.",
      color: "from-slate-900/80 to-blue-900/80",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

const navLinks = [
  { id: 1, name: "About", url: "/about" },
  { id: 2, name: "Contact", url: "/contact" },
  { id: 3, name: "CPNS", url: "/cpns" },
  { id: 4, name: "BUMN", url: "/bumn" },
  { id: 5, name: "Karir", url: "/karir" },
  { id: 6, name: "login", url: "/login" },
];

  // Fungsi pembantu untuk kartu artikel
  const renderArticleCards = (category) => {
    return [1, 2, 3, 4, 5].map((i) => (
      <div key={i} className="min-w-[280px] md:min-w-[320px] group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={`https://images.unsplash.com/photo-1454165833767-0274b27f28a0?auto=format&fit=crop&q=80&w=400&sig=${category}${i}`} 
            alt="Artikel" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest">
            {category}
          </div>
        </div>
        <div className="p-5">
          <p className="text-slate-400 text-xs mb-2">12 April 2024 • 5 Menit Baca</p>
          <h4 className="font-bold text-slate-800 leading-tight mb-3 group-hover:text-blue-600 transition-colors">
            Strategi Lolos Tahap Administrasi {category} 2024
          </h4>
          <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
            Baca Selengkapnya <ChevronRight size={16} />
          </button>
        </div>
      </div>
    ));
  };

  const StaticPage = ({ title, content }) => (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-slate-900">{title}</h1>
      <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
        <p>Terakhir diperbarui: 19 April 2024</p>
        <p>{content}</p>
        <h2 className="text-2xl font-bold text-slate-800 mt-8">Kebijakan Pengguna</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam nec elementum diam. Curabitur sed lectus et purus facilisis varius. In hac habitasse platea dictumst.</p>
        <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Sed nec massa non ligo aliquam hendrerit. Donec elementum elementum neque, vel aliquam nibh.</p>
      </div>
      <button 
        onClick={() => {setCurrentPage('home'); window.scrollTo(0,0);}}
        className="mt-12 bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg"
      >
        Kembali ke Beranda
      </button>
    </div>
  );

  if (currentPage === 'tos') return <StaticPage title="Ketentuan Layanan" content="Syarat dan ketentuan penggunaan layanan Portal Karir Indonesia..." />;
  if (currentPage === 'privacy') return <StaticPage title="Kebijakan Privasi" content="Kami menjaga privasi data Anda dengan standar keamanan tertinggi..." />;

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 scroll-smooth">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 px-6 md:px-12 flex items-center justify-between ${
          isScrolled ? 'py-3 bg-white/90 backdrop-blur-xl border-b border-slate-200/50 shadow-md' : 'py-6 bg-transparent'
        }`}>
        <div className="flex items-center space-x-2 flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Briefcase size={22} strokeWidth={2.5} />
          </div>
          <span className={`text-xl font-bold tracking-tight transition-colors ${isScrolled ? 'text-slate-800' : 'text-white'}`}>
            Portal<span className="text-blue-500">Karir</span>
          </span>
        </div>

        <div className="hidden lg:flex flex-1 max-w-md mx-8">
          <div className="relative w-full group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </span>
            <input
              type="text"
              placeholder="Cari info CPNS, BUMN..."
              className={`w-full border-none rounded-full py-2.5 pl-10 pr-4 outline-none text-sm transition-all ${
                isScrolled ? 'bg-slate-100 focus:bg-white focus:ring-2 focus:ring-blue-500' : 'bg-white/10 backdrop-blur-md text-white placeholder:text-white/60 focus:bg-white/20'
              }`}
            />
          </div>
        </div>

        <div className={`hidden md:flex items-center space-x-6 text-sm font-semibold ${isScrolled ? 'text-slate-600' : 'text-white'}`}>
          {navLinks.map((link) => (
            <a key={link.id} href={`${link.url}`} className="hover:text-blue-500 transition-colors uppercase tracking-wider text-[11px]">{link.name}</a>
          ))}
          <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 transition-all font-bold shadow-lg">
            MASUK
          </button>
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMobileMenuOpen(true)} className={isScrolled ? 'text-slate-600' : 'text-white'}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Bagian Hero dengan Slider Gambar & Efek Bayangan */}
      <section className="relative h-screen w-full overflow-hidden bg-slate-900">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={slide.img} alt="Hero" className="w-full h-full object-cover" />
            <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent`} />
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.color}`} />
            
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
              <div className="max-w-3xl space-y-6">
                <span className="inline-block px-4 py-1.5 bg-blue-600/30 backdrop-blur-md border border-blue-400/30 rounded-full text-blue-200 text-xs font-bold tracking-widest uppercase animate-bounce">
                  Update Terkini 2024
                </span>
                <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-[1.1]">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                  {slide.desc}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
                  <button className="w-full sm:w-auto bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-600/20">
                    Cari Lowongan
                  </button>
                  <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                    Panduan Seleksi
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Kontrol Slider */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 transition-all rounded-full ${i === currentSlide ? 'w-10 bg-blue-500' : 'w-4 bg-white/30'}`}
            />
          ))}
        </div>
      </section>

      {/* Bagian Tentang Kami */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                alt="Tentang Kami" 
                className="rounded-[3rem] shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-600 rounded-3xl -z-0 opacity-20"></div>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm">Tentang Kami</h4>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800">Membantu Masa Depan Indonesia Lebih Baik.</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Portal Karir Indonesia adalah platform informasi terintegrasi yang menyajikan update terbaru seputar rekrutmen CPNS, BUMN, dan karir swasta. Misi kami adalah memudahkan akses informasi karir yang akurat bagi seluruh talenta tanah air.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <p className="text-3xl font-black text-blue-600">50K+</p>
                <p className="text-slate-500 font-medium">Lowongan Aktif</p>
              </div>
              <div>
                <p className="text-3xl font-black text-blue-600">1JT+</p>
                <p className="text-slate-500 font-medium">Pengguna Puas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Baris Artikel Kategori */}
      {['CPNS', 'BUMN', 'KARIR'].map((cat, idx) => (
        <section key={cat} id={cat.toLowerCase()} className={`py-20 overflow-hidden ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h3 className="text-3xl font-black text-slate-800 mb-2">{cat} Updates</h3>
                <p className="text-slate-500">Informasi terbaru seputar seleksi {cat} minggu ini.</p>
              </div>
              <button className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
                Lihat Semua <ChevronRight size={20} />
              </button>
            </div>
            
            <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
              {renderArticleCards(cat)}
            </div>
            
            <button className="w-full mt-6 md:hidden py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-2xl">
              Lihat Semua {cat}
            </button>
          </div>
        </section>
      ))}

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Briefcase size={22} />
              </div>
              <span className="text-2xl font-bold">Portal<span className="text-blue-500">Karir</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Platform pencarian kerja nomor satu di Indonesia untuk sektor publik dan korporasi terkemuka.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors"><InstagramIcon size={18}/></div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors"><TwitterIcon size={18}/></div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors"><FacebookIcon size={18}/></div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Navigasi Cepat</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#about" className="hover:text-blue-500 transition-colors">Tentang Kami</a></li>
              <li><a href="#cpns" className="hover:text-blue-500 transition-colors">Info CPNS</a></li>
              <li><a href="#bumn" className="hover:text-blue-500 transition-colors">Info BUMN</a></li>
              <li><a href="#karir" className="hover:text-blue-500 transition-colors">Loker Swasta</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Bantuan & Legal</h4>
            <ul className="space-y-4 text-slate-400">
              <li><button onClick={() => {setCurrentPage('tos'); window.scrollTo(0,0);}} className="hover:text-blue-500 transition-colors">Ketentuan Layanan</button></li>
              <li><button onClick={() => {setCurrentPage('privacy'); window.scrollTo(0,0);}} className="hover:text-blue-500 transition-colors">Kebijakan Privasi</button></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Pusat Bantuan</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Hubungi Kami</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3"><Mail size={18} className="text-blue-500"/> support@portalkarir.id</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-blue-500"/> (021) 8888-9999</li>
              <li className="flex items-center gap-3"><MapPin size={18} className="text-blue-500"/> Jakarta Selatan, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
          <p>© 2024 Portal Karir Indonesia. Hak Cipta Dilindungi.</p>
        </div>
      </footer>

      {/* Menu Sidebar Mobile */}
      <div className={`fixed inset-0 z-[100] transform transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
        <div className="absolute top-0 right-0 h-full w-4/5 bg-white p-8">
          <div className="flex justify-between items-center mb-12">
            <span className="text-xl font-bold">Portal<span className="text-blue-600">Karir</span></span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-slate-100 rounded-full"><X size={24}/></button>
          </div>
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-bold text-slate-800 hover:text-blue-600">{link.name}</a>
            ))}
            <hr />
            <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold">MASUK SEKARANG</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;