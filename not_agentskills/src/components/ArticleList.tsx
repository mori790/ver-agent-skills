"use client";

import { useMemo, useState } from "react";
import { Article } from "@/types/article";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ArticleList({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return articles;

    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(keyword) ||
        article.tags.some((tag) => tag.toLowerCase().includes(keyword))
    );
  }, [articles, query]);

  return (
    <div className="w-full max-w-2xl">
      <label htmlFor="article-search" className="sr-only">
        記事を検索
      </label>
      <input
        id="article-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="タイトルやタグで検索"
        className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 shadow-sm outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
      />

      <ul className="mt-6 flex flex-col gap-4">
        {filteredArticles.map((article) => (
          <li
            key={article.id}
            className="rounded-lg border border-zinc-200 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {article.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
              <time
                dateTime={article.createdAt}
                className="ml-auto text-xs text-zinc-500 dark:text-zinc-400"
              >
                {formatDate(article.createdAt)}
              </time>
            </div>
          </li>
        ))}

        {filteredArticles.length === 0 && (
          <li className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
            該当する記事が見つかりませんでした。
          </li>
        )}
      </ul>
    </div>
  );
}
