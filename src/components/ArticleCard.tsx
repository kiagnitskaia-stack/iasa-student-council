import Link from "next/link";
import type { Article } from "@/data/articles";

// Картка статті. Уся картка — одне посилання на статтю.
// Як вона розташована (стовпчиком чи в рядок), вирішують стилі сторінки.
export default function ArticleCard({ article }: { article: Article }) {
if (!article) return null;  
return (
    <Link href={`/journal/${article.slug}`} className="card">
      <img src={article.cover} alt="" width="1200" height="630" />
      <div className="card-text">
        <p className="card-category">{article.category}</p>
        <h3>{article.title}</h3>
        <p className="card-summary">{article.summary}</p>
        <p className="card-date">{article.date}</p>
      </div>
    </Link>
  );
}
