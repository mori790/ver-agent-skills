import ArticleList from "@/components/ArticleList";
import { articles } from "@/data/articles";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-16 dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          記事一覧
        </h1>
        <ArticleList articles={articles} />
      </main>
    </div>
  );
}
