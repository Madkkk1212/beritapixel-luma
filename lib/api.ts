import { Article, mockArticles } from "./mock-data";

// Simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getFeaturedArticles(): Promise<Article[]> {
  await delay(800);
  return mockArticles.slice(0, 3);
}

export async function getLatestNews(query?: string, category?: string): Promise<Article[]> {
  await delay(1000);
  let results = [...mockArticles];

  if (category && category !== "Semua") {
    results = results.filter((article) => article.category === category);
  }

  if (query) {
    const lowerQuery = query.toLowerCase();
    results = results.filter(
      (article) =>
        article.title.toLowerCase().includes(lowerQuery) ||
        article.description.toLowerCase().includes(lowerQuery)
    );
  }

  return results;
}

export async function getArticleById(id: string): Promise<Article | null> {
  await delay(500);
  return mockArticles.find((article) => article.id === id) || null;
}
