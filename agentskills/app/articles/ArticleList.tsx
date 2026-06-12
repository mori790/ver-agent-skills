"use client";

import { useMemo, useState } from "react";
import type { Article } from "@/data/articles";

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
}

export default function ArticleList({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return articles;

    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(keyword) ||
        article.tags.some((tag) => tag.toLowerCase().includes(keyword)),
    );
  }, [articles, query]);

  return (
    <div className="flex flex-col gap-6">
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          キーワードで検索
        </span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="タイトルやタグで検索..."
          className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
        />
      </label>

      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        {filteredArticles.length}件の記事
      </p>

      {filteredArticles.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {filteredArticles.map((article) => (
            <li
              key={article.id}
              className="rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
            >
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {article.title}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <time
                dateTime={article.publishedAt}
                className="mt-3 block text-sm text-zinc-500 dark:text-zinc-400"
              >
                {formatDate(article.publishedAt)}
              </time>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          該当する記事が見つかりませんでした。
        </p>
      )}
    </div>
  );
}
