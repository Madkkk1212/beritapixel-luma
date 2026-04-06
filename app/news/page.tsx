import { Suspense } from "react";
import { getLatestNews } from "@/lib/api";
import { CATEGORIES } from "@/lib/mock-data";
import { PixelCard } from "@/components/features/PixelCard";
import { PixelLoader } from "@/components/ui/PixelLoader";
import Link from "next/link";
import { Search } from "lucide-react";

export default async function NewsPage(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const q = typeof searchParams?.q === "string" ? searchParams.q : "";
  const category =
    typeof searchParams?.category === "string" ? searchParams.category : "Semua";

  return (
    <div className="container mx-auto px-4 py-12 z-10 relative md:-mt-10">
      <div className="mb-12 space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold font-sans">
          Portal{" "}
          <span className="text-neon-cyan font-pixel uppercase tracking-widest text-3xl md:text-5xl">
            Berita
          </span>
        </h1>
        <p className="text-primary-fg/70 max-w-2xl text-lg">
          Pembaruan, analisis, dan pemikiran terkini yang disiarkan dari nexus teknologi kami.
        </p>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-6 pt-6 border-t border-primary-fg/10">
          <form action="/news" method="GET" className="relative flex-grow max-w-md">
            <input type="hidden" name="category" value={category} />
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="CARI_ARTIKEL..."
              className="w-full bg-primary-bg border-[3px] border-primary-fg/50 pixel-corners px-4 py-3 pl-12 text-primary-fg placeholder:text-primary-fg/40 focus:outline-none focus:border-neon-cyan font-sans transition-colors"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-fg/50" />
          </form>

          <div className="flex flex-wrap gap-2 items-center">
            {CATEGORIES.map((cat) => {
              const isActive = cat === category;
              return (
                <Link
                  key={cat}
                  href={`/news?category=${cat}${q ? `&q=${q}` : ""}`}
                  className="cursor-none"
                >
                  <div
                    className={`px-4 py-2 border-2 pixel-corners text-sm font-bold transition-all ${
                      isActive
                        ? "bg-neon-green border-neon-green text-primary-bg"
                        : "bg-transparent border-primary-fg/20 text-primary-fg/70 hover:border-primary-fg/50 hover:text-primary-fg"
                    }`}
                  >
                    {cat}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <Suspense fallback={<div className="py-20"><PixelLoader /></div>}>
        <NewsGrid q={q} category={category} />
      </Suspense>
    </div>
  );
}

async function NewsGrid({ q, category }: { q: string; category: string }) {
  const articles = await getLatestNews(q, category);

  if (articles.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <h3 className="font-pixel text-xl text-primary-fg/50">DATA_TIDAK_DITEMUKAN</h3>
        <p className="text-primary-fg/60">
          Coba sesuaikan parameter pencarian atau filter kategori Anda.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article) => (
        <PixelCard key={article.id} article={article} />
      ))}
    </div>
  );
}
