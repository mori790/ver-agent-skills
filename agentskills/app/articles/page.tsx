import { getArticles } from "@/data/articles";
import ArticleList from "./ArticleList";

export default function ArticlesPage() {
  const articles = getArticles();

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black">
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:px-8">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          記事一覧
        </h1>
        <div className="mt-8">
          <ArticleList articles={articles} />
        </div>
      </main>
    </div>
  );
}
