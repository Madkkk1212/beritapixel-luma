"use client";

import { useBookmarkStore } from "@/store/bookmarks";
import { Article } from "@/lib/mock-data";
import { PixelButton } from "@/components/ui/PixelButton";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { useEffect, useState } from "react";

export function BookmarkButton({ article }: { article: Article }) {
  const [mounted, setMounted] = useState(false);
  const isBookmarked = useBookmarkStore((state) => state.isBookmarked(article.id));
  const addBookmark = useBookmarkStore((state) => state.addBookmark);
  const removeBookmark = useBookmarkStore((state) => state.removeBookmark);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <PixelButton variant="outline" size="sm" disabled className="w-10 opacity-0" />;
  }

  const handleToggle = () => {
    if (isBookmarked) {
      removeBookmark(article.id);
    } else {
      addBookmark(article);
    }
  };

  return (
    <PixelButton 
      variant={isBookmarked ? "primary" : "outline"} 
      onClick={handleToggle}
      className={`px-3 ${isBookmarked ? 'bg-neon-green text-primary-bg hover:bg-neon-green/80' : ''}`}
      aria-label={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
    >
      {isBookmarked ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
    </PixelButton>
  );
}
