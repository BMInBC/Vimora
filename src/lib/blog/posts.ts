export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  lastUpdated: string;
  author: string;
  readingTime: string;
  tags: string[];
  category: string;
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "convert-compress-resize-videos-offline-vimora",
    title: "Vimora: Convert, Compress & Resize Videos Offline on Windows",
    description:
      "Convert HEVC, MOV, and MKV to MP4, shrink clips for WhatsApp or Discord, and reframe 16:9 to 9:16 offline on Windows with Vimora.",
    date: "2026-12-02",
    lastUpdated: "2026-12-02",
    author: "BMInBC",
    readingTime: "5 min read",
    tags: [
      "video converter",
      "video compressor",
      "hevc to mp4",
      "tiktok video resizer",
      "offline media converter",
    ],
    category: "Product Guide",
  },
];
