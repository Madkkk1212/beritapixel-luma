"use client";

import { PixelButton } from "@/components/ui/PixelButton";
import { Mail } from "lucide-react";
import { useState } from "react";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 mb-3 text-primary-fg/70 group-hover:text-neon-cyan transition-colors">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 mb-3 text-primary-fg/70 group-hover:text-cyan-400 transition-colors">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 mb-3 text-primary-fg/70 group-hover:text-blue-500 transition-colors">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 z-10 relative">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-sans mb-4 text-center">
          JALIN_KONEKSI
        </h1>
        <p className="text-primary-fg/60 text-center mb-12 max-w-xl mx-auto font-sans">
          Apakah Anda memiliki pertanyaan, proposal proyek, atau sekadar ingin mengirim sinyal melalui web — jangan ragu untuk menghubungi saya.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-primary-bg border-[3px] border-primary-fg/20 pixel-corners p-6 md:p-8">
            {status === "success" ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 bg-neon-green/20 border-2 border-neon-green pixel-corners flex items-center justify-center text-neon-green mb-4">
                  <Mail className="w-8 h-8" />
                </div>
                <h3 className="font-pixel text-xl text-neon-green">TRANSMISI_TERKIRIM</h3>
                <p className="text-primary-fg/70">
                  Pesan diterima. Saya akan merespons sinyal Anda segera.
                </p>
                <PixelButton variant="outline" className="mt-8" onClick={() => setStatus("idle")}>
                  KIRIM_LAGI
                </PixelButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-pixel text-[10px] text-primary-fg/80 uppercase">
                    Identitas_Anda
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    placeholder="Nama lengkap Anda"
                    className="w-full bg-black/50 border-[2px] border-primary-fg/30 pixel-corners px-4 py-3 text-primary-fg placeholder:text-primary-fg/30 focus:outline-none focus:border-neon-cyan transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="font-pixel text-[10px] text-primary-fg/80 uppercase">
                    Alamat_Kembali
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    placeholder="email@domain.com"
                    className="w-full bg-black/50 border-[2px] border-primary-fg/30 pixel-corners px-4 py-3 text-primary-fg placeholder:text-primary-fg/30 focus:outline-none focus:border-neon-cyan transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="font-pixel text-[10px] text-primary-fg/80 uppercase">
                    Data_Pesan
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder="Tulis pesan Anda di sini..."
                    className="w-full bg-black/50 border-[2px] border-primary-fg/30 pixel-corners px-4 py-3 text-primary-fg placeholder:text-primary-fg/30 focus:outline-none focus:border-neon-cyan transition-colors resize-none"
                  />
                </div>

                <PixelButton
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "MENGIRIM..." : "KIRIM_PESAN"}
                </PixelButton>
              </form>
            )}
          </div>

          {/* Socials & Info */}
          <div className="space-y-8 flex flex-col justify-center">
            <div className="space-y-4">
              <h2 className="font-pixel text-lg text-neon-purple">SALURAN_KOMUNIKASI</h2>
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="flex flex-col items-center justify-center p-6 border-[2px] border-primary-fg/20 pixel-corners hover:border-neon-cyan hover:bg-neon-cyan/10 transition-colors group cursor-none">
                  <GithubIcon />
                  <span className="font-pixel text-[9px]">GITHUB</span>
                </a>
                <a href="#" className="flex flex-col items-center justify-center p-6 border-[2px] border-primary-fg/20 pixel-corners hover:border-cyan-400 hover:bg-cyan-400/10 transition-colors group cursor-none">
                  <TwitterIcon />
                  <span className="font-pixel text-[9px]">TWITTER</span>
                </a>
                <a href="#" className="flex flex-col items-center justify-center p-6 border-[2px] border-primary-fg/20 pixel-corners hover:border-blue-500 hover:bg-blue-500/10 transition-colors group cursor-none">
                  <LinkedinIcon />
                  <span className="font-pixel text-[9px]">LINKEDIN</span>
                </a>
                <a href="mailto:kontak@nexus.com" className="flex flex-col items-center justify-center p-6 border-[2px] border-primary-fg/20 pixel-corners hover:border-neon-green hover:bg-neon-green/10 transition-colors group cursor-none">
                  <Mail className="w-8 h-8 mb-3 text-primary-fg/70 group-hover:text-neon-green transition-colors" />
                  <span className="font-pixel text-[9px]">EMAIL</span>
                </a>
              </div>
            </div>

            <div className="bg-primary-fg/5 p-6 border-l-4 border-neon-cyan pixel-corners">
              <p className="font-sans text-primary-fg/80 text-sm">
                <strong>Lokasi Markas:</strong><br />
                Sektor 7G, Matriks Cyber<br />
                Jakarta, Indonesia 🇮🇩
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
