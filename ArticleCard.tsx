import type { Article } from "../types/news";
import ImagePlaceholder from "./ImagePlaceholder";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      {article.urlToImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.urlToImage}
          alt={article.title}
          className="h-48 w-full rounded object-cover"
        />
      ) : (
        <ImagePlaceholder />
      )}

      <p className="mt-3 text-xs font-medium text-amber-700">
        {article.source?.name}
      </p>
      <h2 className="mt-1 font-semibold leading-snug text-slate-900">
        {article.title}
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        By {article.author ?? "Unknown"} on{" "}
        {new Date(article.publishedAt).toLocaleDateString()}
      </p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto pt-3 font-medium text-sky-700 underline"
      >
        Read more
      </a>
    </article>
  );
}
