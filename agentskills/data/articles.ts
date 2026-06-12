export interface Article {
  id: string;
  title: string;
  tags: string[];
  publishedAt: string; // ISO 8601 (YYYY-MM-DD)
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Next.js App Routerで始めるサーバーコンポーネント入門",
    tags: ["Next.js", "React"],
    publishedAt: "2026-05-20",
  },
  {
    id: "2",
    title: "TypeScriptの型安全なAPI設計パターン",
    tags: ["TypeScript", "API"],
    publishedAt: "2026-05-12",
  },
  {
    id: "3",
    title: "Tailwind CSSでダークモード対応のUIを作る",
    tags: ["Tailwind CSS", "CSS", "デザイン"],
    publishedAt: "2026-04-28",
  },
  {
    id: "4",
    title: "Reactのパフォーマンスを改善する5つのテクニック",
    tags: ["React", "パフォーマンス"],
    publishedAt: "2026-04-15",
  },
  {
    id: "5",
    title: "Next.jsのキャッシュ戦略を完全に理解する",
    tags: ["Next.js", "パフォーマンス"],
    publishedAt: "2026-03-30",
  },
  {
    id: "6",
    title: "アクセシビリティを考慮したフォーム設計",
    tags: ["アクセシビリティ", "デザイン", "HTML"],
    publishedAt: "2026-03-18",
  },
  {
    id: "7",
    title: "ESLintとPrettierでチーム開発のコード品質を保つ",
    tags: ["JavaScript", "開発環境"],
    publishedAt: "2026-02-25",
  },
  {
    id: "8",
    title: "TypeScriptのジェネリクスを使いこなす",
    tags: ["TypeScript"],
    publishedAt: "2026-02-10",
  },
  {
    id: "9",
    title: "Next.jsでのSEO対策とメタデータ設定",
    tags: ["Next.js", "SEO"],
    publishedAt: "2026-01-22",
  },
  {
    id: "10",
    title: "CSS Grid Layoutでレスポンシブデザインを実装する",
    tags: ["CSS", "デザイン"],
    publishedAt: "2026-01-08",
  },
];

export function getArticles(): Article[] {
  return articles;
}
