export interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  author: string;
  publishedAt: string;
  urlToImage: string;
  category: string;
}

export const mockArticles: Article[] = [
  {
    id: "1",
    title: "Masa Depan Komputasi Kuantum: Melampaui Batas",
    description: "Supremasi kuantum bukan lagi konsep teoritis. Dengan kemajuan baru dalam koreksi kesalahan, batas kemampuan komputer konvensional segera tergantikan.",
    content: "Konten lengkap artikel pertama.",
    author: "Dr. Rina Kusumawati",
    publishedAt: new Date().toISOString(),
    urlToImage: "https://picsum.photos/seed/quantum/800/450",
    category: "Teknologi",
  },
  {
    id: "2",
    title: "Estetika Cyberpunk: Inspirasi Desain Web Modern",
    description: "Bagaimana desain web modern semakin meminjam estetika kota neon dari fiksi ilmiah era 80-an dan game retro klasik.",
    content: "Konten lengkap artikel kedua.",
    author: "Budi Santoso",
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    urlToImage: "https://picsum.photos/seed/cyberpunk/800/450",
    category: "Desain",
  },
  {
    id: "3",
    title: "Next.js 15 App Router: Server Components Dijelaskan",
    description: "Menyelami paradigma baru aplikasi React yang mengutamakan server dan dampaknya terhadap performa aplikasi web modern.",
    content: "Konten lengkap artikel ketiga.",
    author: "Agus Prasetyo",
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    urlToImage: "https://picsum.photos/seed/nextjs/800/450",
    category: "Pengembangan",
  },
  {
    id: "4",
    title: "AI Akan Menulis 80% Kode pada 2027?",
    description: "Sebuah studi baru menunjukkan bahwa agen AI pair-programming sedang merevolusi siklus hidup pengembangan perangkat lunak secara drastis.",
    content: "Konten lengkap artikel keempat.",
    author: "Dian Permatasari",
    publishedAt: new Date(Date.now() - 259200000).toISOString(),
    urlToImage: "https://picsum.photos/seed/aicode/800/450",
    category: "AI",
  },
  {
    id: "5",
    title: "Kebangkitan Pixel Art di UI Modern",
    description: "Mengapa para pengembang memadukan framework hyper-modern dengan estetika 8-bit yang nostalgik — dan hasilnya justru terlihat premium.",
    content: "Konten lengkap artikel kelima.",
    author: "Hendra Wijaya",
    publishedAt: new Date(Date.now() - 345600000).toISOString(),
    urlToImage: "https://picsum.photos/seed/pixelart/800/450",
    category: "Desain",
  },
  {
    id: "6",
    title: "Memahami Zustand untuk State Management React",
    description: "Pendekatan minimalis untuk state global di React yang melewati boilerplate Redux — ringan, cepat, dan intuitif.",
    content: "Konten lengkap artikel keenam.",
    author: "Dewi Rahayu",
    publishedAt: new Date(Date.now() - 432000000).toISOString(),
    urlToImage: "https://picsum.photos/seed/zustand/800/450",
    category: "Pengembangan",
  },
];

export const CATEGORIES = ["Semua", "Teknologi", "Desain", "Pengembangan", "AI"];
