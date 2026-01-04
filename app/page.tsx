"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Maximize,
  Minimize,
  ChevronRight,
  ChevronLeft,
  Shield,
  Server,
  Layers,
  Box,
  Cpu,
  Lock,
  UserCheck,
  Fingerprint,
  FileDigit,
  Terminal,
} from "lucide-react";

// --- DATA SLIDE (Sesuai Script Extended) ---
const slides = [
  {
    id: "intro",
    title: "VIRTUAL MACHINE & SECURITY",
    subtitle: "Tugas Besar Sistem Operasi - Minggu 15",
    content: [
      "Hamam Nashiruddin",
      "103012400118",
      "IF4806",
    ],
    icon: <Terminal size={80} className="text-blue-400" />,
    layout: "center",
  },
  {
    id: "vm-def",
    title: "Virtual Machine (VM)",
    subtitle: "Konsep 'Komputer di dalam Komputer'",
    content: [
      "Emulasi sistem komputer fisik menggunakan software.",
      "Host OS: Sistem Operasi Utama.",
      "Guest OS: Sistem Operasi di dalam VM.",
      "Sepenuhnya terisolasi dari hardware asli.",
    ],
    icon: <Box size={60} className="text-emerald-400" />,
    visual: "vm-layer",
    layout: "split",
  },
  {
    id: "vm-benefits",
    title: "Mengapa Menggunakan VM?",
    subtitle: "3 Keuntungan Utama",
    content: [
      { title: "Isolasi (Sandboxing)", desc: "Aman dari virus & crash sistem.", icon: <Shield size={24} /> },
      { title: "Efisiensi Hardware", desc: "1 Server Fisik = Banyak VM.", icon: <Cpu size={24} /> },
      { title: "Recovery Mudah", desc: "Fitur Snapshot & Portable.", icon: <Layers size={24} /> },
    ],
    layout: "cards",
  },
  {
    id: "hypervisor",
    title: "Tipe Hypervisor",
    subtitle: "Sang Pengelola Virtualisasi",
    content: [
      {
        type: "Tipe 1 (Bare Metal)",
        desc: "Langsung di Hardware. Performa Tinggi. (Contoh: ESXi, Hyper-V)",
        color: "bg-blue-900/50",
      },
      {
        type: "Tipe 2 (Hosted)",
        desc: "Berjalan di atas OS. Mudah digunakan. (Contoh: VirtualBox)",
        color: "bg-purple-900/50",
      },
    ],
    icon: <Server size={60} className="text-orange-400" />,
    layout: "comparison",
  },
  {
    id: "cia",
    title: "Security: CIA Triad",
    subtitle: "3 Pilar Keamanan Informasi",
    content: [
      { label: "Confidentiality", desc: "Hanya akses untuk yang berhak (Enkripsi).", icon: <Lock /> },
      { label: "Integrity", desc: "Data utuh & tidak dimanipulasi (Hashing).", icon: <FileDigit /> },
      { label: "Availability", desc: "Sistem selalu tersedia (Anti-DDoS).", icon: <Server /> },
    ],
    layout: "triangle",
  },
  {
    id: "auth-hash",
    title: "Authentication & Hash",
    subtitle: "Verifikasi Identitas & Integritas",
    content: [
      { title: "Authentication", points: ["Something you know (Password)", "Something you have (Token)", "Something you are (Biometric)"] },
      { title: "Hashing", points: ["Fungsi satu arah (One-way)", "Menyimpan password aman", "Cek integritas file ISO"] },
    ],
    icon: <UserCheck size={60} className="text-pink-400" />,
    layout: "split-list",
  },
  {
    id: "closing",
    title: "TERIMA KASIH",
    subtitle: "Semoga Bermanfaat",
    content: ["", ""],
    icon: <Fingerprint size={80} className="text-cyan-400" />,
    layout: "center",
  },
];

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // --- CONTROLS ---
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans selection:bg-blue-500/30"
    >
      {/* --- BACKGROUND DECORATION --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-slate-800/50 rounded-full opacity-20" />
      </div>

      {/* --- HEADER / TOOLBAR --- */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="text-slate-500 text-sm font-mono tracking-widest">
          Telkom University
        </div>
        <button
          onClick={toggleFullscreen}
          className="p-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-colors backdrop-blur-sm border border-slate-700"
        >
          {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
        </button>
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="relative w-full h-full flex items-center justify-center p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-6xl h-full flex flex-col justify-center"
          >
            {/* RENDER LAYOUTS */}
            
            {/* 1. CENTER LAYOUT (Intro & Outro) */}
            {slide.layout === "center" && (
              <div className="text-center flex flex-col items-center gap-6">
                <motion.div
                  initial={{ rotate: -10, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700 shadow-2xl shadow-blue-900/20"
                >
                  {slide.icon}
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {slide.title}
                </h1>
                <h2 className="text-2xl text-slate-400 font-light">{slide.subtitle}</h2>
                <div className="mt-8 space-y-2">
                  {(slide.content as string[]).map((text, i) => (
                    <p key={i} className="text-lg font-mono text-slate-300">
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* 2. SPLIT LAYOUT (Definition & Lists) */}
            {slide.layout === "split" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-blue-400">
                    {slide.icon}
                    <h2 className="text-4xl font-bold text-white">{slide.title}</h2>
                  </div>
                  <h3 className="text-xl text-slate-400 italic">{slide.subtitle}</h3>
                  <ul className="space-y-4">
                    {(slide.content as string[]).map((text, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-start gap-3 text-lg text-slate-200"
                      >
                        <ChevronRight className="text-blue-500 mt-1 shrink-0" />
                        {text}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                {/* Visual Representation for VM */}
                <div className="flex justify-center">
                  <div className="relative w-64 h-64 border-2 border-slate-600 rounded-xl flex items-center justify-center bg-slate-900/50 backdrop-blur">
                    <span className="absolute top-2 left-2 text-xs text-slate-500">HARDWARE</span>
                    <div className="w-48 h-48 border-2 border-blue-600 rounded-lg flex items-center justify-center bg-blue-900/20">
                      <span className="absolute top-2 left-2 text-xs text-blue-400">HOST OS</span>
                      <motion.div 
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="w-32 h-32 border-2 border-emerald-500 rounded flex items-center justify-center bg-emerald-900/30 shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                      >
                         <span className="text-emerald-400 font-bold">VM (Guest)</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. CARDS LAYOUT (Benefits) */}
            {slide.layout === "cards" && (
              <div className="flex flex-col h-full justify-center">
                <div className="mb-10 text-center">
                  <h2 className="text-4xl font-bold mb-2">{slide.title}</h2>
                  <p className="text-slate-400">{slide.subtitle}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(slide.content as any[]).map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.15 }}
                      whileHover={{ y: -10, borderColor: "#60A5FA" }}
                      className="p-8 rounded-2xl bg-slate-800/30 border border-slate-700 backdrop-blur-sm flex flex-col items-center text-center gap-4 transition-colors"
                    >
                      <div className="p-4 bg-blue-500/10 rounded-full text-blue-400">
                        {item.icon}
                      </div>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. COMPARISON LAYOUT (Hypervisors) */}
            {slide.layout === "comparison" && (
              <div className="space-y-8">
                 <div className="text-center">
                  <h2 className="text-4xl font-bold text-white">{slide.title}</h2>
                  <p className="text-slate-400 mt-2">{slide.subtitle}</p>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    {(slide.content as any[]).map((item, i) => (
                       <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.2 }}
                        className={`p-8 rounded-2xl border border-slate-700 ${item.color} backdrop-blur-sm`}
                       >
                         <h3 className="text-2xl font-bold mb-4">{item.type}</h3>
                         <p className="text-slate-200 text-lg leading-relaxed">{item.desc}</p>
                       </motion.div>
                    ))}
                 </div>
              </div>
            )}

             {/* 5. TRIANGLE LAYOUT (CIA Triad) */}
             {slide.layout === "triangle" && (
              <div className="flex flex-col items-center justify-center h-full">
                <h2 className="text-4xl font-bold mb-12">{slide.title}</h2>
                <div className="relative w-[500px] h-[400px]">
                  {/* Top */}
                  <motion.div 
                    initial={{opacity: 0, y: -50}} animate={{opacity: 1, y: 0}} transition={{delay: 0.2}}
                    className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center w-64 text-center"
                  >
                     <div className="p-4 bg-red-500/20 rounded-full text-red-400 mb-2 border border-red-500/50"><Lock size={32}/></div>
                     <h3 className="font-bold text-red-400 text-xl">CONFIDENTIALITY</h3>
                     <p className="text-xs text-slate-400">Enkripsi & Hak Akses</p>
                  </motion.div>

                  {/* Bottom Left */}
                  <motion.div 
                    initial={{opacity: 0, x: -50}} animate={{opacity: 1, x: 0}} transition={{delay: 0.4}}
                    className="absolute bottom-0 left-0 flex flex-col items-center w-64 text-center"
                  >
                     <div className="p-4 bg-green-500/20 rounded-full text-green-400 mb-2 border border-green-500/50"><FileDigit size={32}/></div>
                     <h3 className="font-bold text-green-400 text-xl">INTEGRITY</h3>
                     <p className="text-xs text-slate-400">Hashing & Signature</p>
                  </motion.div>

                  {/* Bottom Right */}
                  <motion.div 
                     initial={{opacity: 0, x: 50}} animate={{opacity: 1, x: 0}} transition={{delay: 0.6}}
                    className="absolute bottom-0 right-0 flex flex-col items-center w-64 text-center"
                  >
                     <div className="p-4 bg-yellow-500/20 rounded-full text-yellow-400 mb-2 border border-yellow-500/50"><Server size={32}/></div>
                     <h3 className="font-bold text-yellow-400 text-xl">AVAILABILITY</h3>
                     <p className="text-xs text-slate-400">Backup & Redundancy</p>
                  </motion.div>
                  
                  {/* Connecting Lines (Decorative) */}
                  <svg className="absolute inset-0 pointer-events-none opacity-20" width="100%" height="100%">
                    <line x1="50%" y1="20%" x2="20%" y2="80%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="50%" y1="20%" x2="80%" y2="80%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="20%" y1="80%" x2="80%" y2="80%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
                  </svg>
                </div>
              </div>
            )}

             {/* 6. SPLIT LIST LAYOUT (Auth & Hash) */}
             {slide.layout === "split-list" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-full items-center">
                 <div className="flex flex-col items-center justify-center md:items-start">
                    <div className="p-6 bg-pink-500/10 rounded-full mb-6 border border-pink-500/30">
                      {slide.icon}
                    </div>
                    <h2 className="text-4xl font-bold mb-2">{slide.title}</h2>
                    <p className="text-slate-400">{slide.subtitle}</p>
                 </div>
                 <div className="space-y-8">
                    {(slide.content as any[]).map((section, i) => (
                      <div key={i} className="bg-slate-800/40 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-bold text-blue-300 mb-4 border-b border-slate-700 pb-2">
                          {section.title}
                        </h3>
                        <ul className="space-y-2">
                          {section.points.map((point: string, j: number) => (
                            <li key={j} className="flex items-center gap-2 text-slate-300">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                 </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

      {/* --- FOOTER / NAVIGATION --- */}
      <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-center z-50 bg-gradient-to-t from-slate-950 to-transparent">
        <div className="text-slate-600 text-sm">
          Slide {currentSlide + 1} / {slides.length}
        </div>
        
        <div className="flex gap-4">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-white border border-slate-700"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="p-3 rounded-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-white shadow-lg shadow-blue-900/50"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}