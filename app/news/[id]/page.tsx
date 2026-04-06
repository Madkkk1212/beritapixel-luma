import Image from "next/image";
import { notFound } from "next/navigation";
import { getArticleById } from "@/lib/api";
import { PixelTag } from "@/components/ui/PixelTag";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { BookmarkButton } from "@/components/features/BookmarkButton";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function ArticlePage(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const article = await getArticleById(params.id);

  if (!article) {
    notFound();
  }

  const dateStr = new Date(article.publishedAt).toLocaleDateString("id-ID", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <ReadingProgress />

      <article className="max-w-4xl mx-auto px-4 py-8 md:py-12 z-10 relative">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-primary-fg/60 hover:text-white transition-colors mb-8 cursor-none font-pixel text-[10px]"
        >
          <ArrowLeft className="w-4 h-4" /> KEMBALI_KE_GRID
        </Link>

        {/* Header content */}
        <header className="space-y-6 mb-8 md:mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <PixelTag variant="cyan">{article.category}</PixelTag>
            <BookmarkButton article={article} />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold font-sans tracking-tight leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-4 text-primary-fg/60 font-sans border-y border-primary-fg/10 py-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary-fg/10 flex items-center justify-center font-bold font-pixel text-[10px]">
                {article.author.charAt(0)}
              </span>
              <span className="font-medium text-primary-fg">{article.author}</span>
            </div>
            <span>&bull;</span>
            <time>{dateStr}</time>
          </div>
        </header>

        {/* Hero Image */}
        <div className="relative w-full aspect-[21/9] md:aspect-[2.5/1] bg-zinc-900 border-[4px] border-primary-fg/20 pixel-corners mb-12">
          <div className="absolute inset-0 bg-neon-cyan/5 mix-blend-overlay z-10 pointer-events-none" />
          <Image
            src={article.urlToImage}
            alt={article.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-invert prose-lg max-w-none font-sans prose-headings:font-sans prose-headings:font-bold prose-a:text-neon-cyan prose-img:border-[3px] prose-img:border-primary-fg/20 prose-img:pixel-corners">
          <p className="lead text-xl md:text-2xl text-primary-fg/90 font-medium mb-8">
            {article.description}
          </p>

          <div className="space-y-6 text-primary-fg/80 leading-relaxed">
            <p>
              Dalam beberapa bulan terakhir, diskusi seputar integrasi struktur desain tingkat tinggi dan framework modern telah mencapai puncaknya. {article.content} Pola serupa dapat diamati di berbagai platform, mengindikasikan pergeseran sistemik dalam cara para pengembang mendekati metodologi UX dan UI.
            </p>
            <p>
              Untuk mengilustrasikan hal ini, pertimbangkan paradigma arsitektur yang mendominasi industri selama satu dekade terakhir. Kecepatan perkembangan teknologi yang luar biasa mengharuskan framework yang adaptif dan tangguh.
            </p>
            <blockquote>
              &ldquo;Desain terbaik adalah yang tidak terlihat oleh pengguna, namun terasa sangat diperlukan dalam alur kerja mereka.&rdquo; — Arsitek Sistem
            </blockquote>
            <p>
              Evolusi ini sangat terlihat ketika menganalisis metrik performa aplikasi terbaru yang di-deploy di edge network. Infrastruktur digital masa depan dibangun di atas fondasi efisiensi, skalabilitas, dan pengalaman pengguna yang mulus.
            </p>
            <h2>Implikasi bagi Pengembang Indonesia</h2>
            <p>
              Ekosistem teknologi Indonesia berkembang pesat. Dengan semakin banyaknya startup dan perusahaan teknologi lokal yang mengadopsi stack modern, pemahaman mendalam tentang paradigma-paradigma ini menjadi kunci keunggulan kompetitif di pasar yang terus berevolusi.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
