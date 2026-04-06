"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Article } from "@/lib/mock-data";
import { PixelTag } from "@/components/ui/PixelTag";

export function PixelCard({ article }: { article: Article }) {
  const dateStr = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link href={`/news/${article.id}`} className="block h-full cursor-none">
      <motion.article
        whileHover={{ scale: 1.03, y: -5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="h-full flex flex-col bg-primary-bg border-[3px] border-primary-fg/20 pixel-corners group overflow-hidden relative"
      >
        {/* Glow Hover Effect (absolute positioned, invisible until hover) */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ring-2 ring-neon-green/50 pixel-corners shadow-[0_0_15px_rgba(0,255,156,0.3)] z-10" />

        {/* Thumbnail - 16:9 Aspect Ratio */}
        <div className="relative w-full pt-[56.25%] bg-zinc-900 border-b-[3px] border-primary-fg/20 group-hover:border-neon-green/50 transition-colors z-0">
          <Image
            src={article.urlToImage}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWYyOTM3IiAvPjwvc3ZnPg=="
          />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-grow p-5 space-y-4 relative z-0">
          <div className="flex justify-between items-center">
            <PixelTag variant="cyan">{article.category}</PixelTag>
            <time className="font-pixel text-[9px] text-primary-fg/60">
              {dateStr}
            </time>
          </div>

          <div className="space-y-2 flex-grow">
            <h3 className="text-xl font-bold font-sans text-primary-fg group-hover:text-white line-clamp-2 leading-tight">
              {article.title}
            </h3>
            <p className="text-primary-fg/70 text-sm line-clamp-3">
              {article.description}
            </p>
          </div>

          <div className="pt-2 border-t border-primary-fg/10 flex items-center justify-between">
            <span className="text-xs text-primary-fg/50 font-medium">
              By {article.author}
            </span>
            <span className="font-pixel text-[9px] text-neon-green opacity-0 group-hover:opacity-100 transition-opacity">
              READ_MORE()
            </span>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
