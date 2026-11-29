// Персональна сторінка автора: адреса /authors/<slug>
// Показує, хто це, як з ним зв'язатися, і всі його статті.

import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getAuthor } from "@/lib/articles";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const found = await getAuthor(slug);

  if (!found) {
    notFound();
  }

  const { author, articles } = found;

  return (
    <>
      <div className="page-intro author-header">
        {author.photo ? (
          <img className="author-photo author-photo-large" src={author.photo} alt="" width="112" height="112" />
        ) : (
          <span className="author-initials author-photo-large">{author.initials}</span>
        )}
        <div>
          <h1>{author.name}</h1>
          <p>{author.role}</p>
          {author.telegram && (
            <p>
              <a href={author.telegram}>Написати в Telegram</a>
            </p>
          )}
        </div>
      </div>

      <section className="section">
        <h2>Статті автора</h2>
        <div className="related">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
