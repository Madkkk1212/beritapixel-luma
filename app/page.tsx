import Link from "next/link";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelCard } from "@/components/features/PixelCard";
import { getFeaturedArticles } from "@/lib/api";
import { CATEGORIES } from "@/lib/mock-data";
import { PixelTag } from "@/components/ui/PixelTag";

export default async function Home() {
  const articles = await getFeaturedArticles();

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center text-center px-4 pt-10">
        <div className="max-w-4xl space-y-8 z-10">
          <div className="mx-auto w-24 h-24 bg-neon-green pixel-corners flex items-center justify-center shadow-[0_0_40px_rgba(0,255,156,0.5)] mb-8">
            <span className="font-pixel text-4xl text-primary-bg">L</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-bold font-sans tracking-tight">
            Membangun Masa Depan <br className="hidden md:block" />
            dengan <span className="text-neon-cyan">Kode</span> &{" "}
            <span className="text-neon-purple">Berita</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-fg/70 max-w-2xl mx-auto font-sans">
            Portofolio digital premium dan platform berita teknologi. Menjelajahi persimpangan antara pengembangan web modern, kecerdasan buatan, dan desain mutakhir.
          </p>
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/news" className="cursor-none">
              <PixelButton variant="primary" size="lg">Jelajahi Artikel</PixelButton>
            </Link>
            <Link href="/about" className="cursor-none">
              <PixelButton variant="outline" size="lg">Tentang Saya</PixelButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="container mx-auto px-4 z-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-pixel text-xl uppercase text-neon-green">BERITA_TERBARU()</h2>
          <Link
            href="/news"
            className="text-primary-fg/60 hover:text-white font-pixel text-[10px] hidden sm:block"
          >
            LIHAT_SEMUA &gt;&gt;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <PixelCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Trending Topics */}
      <section className="container mx-auto px-4 py-12 z-10">
        <div className="bg-primary-fg/5 p-8 border-2 border-primary-fg/10 pixel-corners">
          <h2 className="font-pixel text-lg mb-6 flex items-center gap-2">
            <span className="w-3 h-3 bg-neon-cyan pixel-corners inline-block animate-pulse" />
            TOPIK_TRENDING
          </h2>
          <div className="flex flex-wrap gap-4">
            {CATEGORIES.filter((c) => c !== "Semua").map((cat, i) => {
              const variants = ["green", "cyan", "purple", "default"] as const;
              return (
                <Link key={cat} href={`/news?category=${cat}`} className="cursor-none">
                  <PixelTag
                    variant={variants[i % variants.length]}
                    className="text-sm px-4 py-2 hover:bg-white/10 transition-colors"
                  >
                    #{cat}
                  </PixelTag>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
