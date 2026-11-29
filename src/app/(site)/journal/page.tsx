// Журнал — список усіх статей із фільтром і пошуком: адреса /journal

import ArticleBrowser from "@/components/ArticleBrowser";
import { getArticles, getCategories } from "@/lib/articles";

export default async function JournalPage() {
  const articles = await getArticles();
  const categories = await getCategories();

  return (
    <>
      <div className="page-intro">
        <h1>Журнал</h1>
        <p>Новини студради, гайди та анонси подій.</p>
      </div>

      <ArticleBrowser articles={articles} categories={categories} />
    </>
  );
}
