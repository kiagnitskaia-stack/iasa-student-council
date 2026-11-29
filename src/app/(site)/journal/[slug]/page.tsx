// Сторінка однієї статті: адреса /journal/<slug>
// Квадратні дужки в назві папки [slug] означають, що на цьому місці в адресі
// може бути будь-що. Наприклад, для /journal/sesiya-bez-stresu slug = "sesiya-bez-stresu".

import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getArticle, getArticles } from "@/lib/articles";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ArticlePage({ params }: Props) {
  // Дізнаємося slug з адреси. await потрібен, бо Next.js передає його не одразу.
  const { slug } = await params;

  // Шукаємо статтю з таким slug.
  const article = await getArticle(slug);

  // Якщо не знайшли — показуємо сторінку «404, не знайдено».
  if (!article) {
    notFound();
  }

  // Схожі матеріали: інші статті з тієї ж теми.
  const articles = await getArticles();
  const related = articles.filter((item) => item.category === article.category && item.slug !== article.slug);

  return (
    <>
      <article className="article">
        <p className="article-info">
          <span className="article-category">{article.category}</span>
          <span>{article.date}</span>
          <span>{article.minutes} хв читання</span>
        </p>

        <h1>{article.title}</h1>

        <img className="article-cover" src={article.cover} alt="" width="1200" height="630" />

        <div className="article-text">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <aside className="author">
          {article.author.photo ? (
            <img className="author-photo" src={article.author.photo} alt="" width="56" height="56" />
          ) : (
            <span className="author-initials">{article.author.initials}</span>
          )}
          <div>
            <p>
              <strong>
                <Link href={`/authors/${article.author.slug}`}>{article.author.name}</Link>
              </strong>
            </p>
            <p className="author-role">{article.author.role}</p>
            {article.author.telegram && (
              <p>
                <a href={article.author.telegram}>Написати в Telegram</a>
              </p>
            )}
          </div>
        </aside>

        <Link href="/journal" className="back-link">
          Повернутися до журналу
        </Link>
      </article>

      {related.length > 0 && (
        <section className="section">
          <h2>Схожі матеріали</h2>
          <div className="related">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
