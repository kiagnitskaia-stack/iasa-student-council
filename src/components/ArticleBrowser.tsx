"use client";
// Список статей журналу з фільтром за категорією та пошуком за словами.

import { useState } from "react";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/data/articles";

type Props = {
  articles: Article[];
  categories: string[];
};

export default function ArticleBrowser({ articles, categories }: Props) {
  // Вибрана категорія ("" означає «усі») і слова з рядка пошуку
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  // Залишаємо лише статті, які підходять і за категорією, і за пошуком
  const words = search.trim().toLowerCase();
  const visibleArticles = articles.filter((article) => {
    const matchesCategory = category === "" || article.category === category;
    const matchesSearch = (article.title + " " + article.summary).toLowerCase().includes(words);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="article-list">
      <h2>Усі матеріали</h2>

      <div className="journal-tools">
        <div className="field">
          <label htmlFor="search">Пошук за словами</label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Наприклад: сесія"
          />
        </div>

        <div className="filters">
          <button
            type="button"
            className={category === "" ? "filter-button is-active" : "filter-button"}
            aria-pressed={category === ""}
            onClick={() => setCategory("")}
          >
            Усі
          </button>
          {Array.from(new Set(categories)).map((name) => (
            <button
              key={name}
              type="button"
              className={name === category ? "filter-button is-active" : "filter-button"}
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {visibleArticles.length === 0 && <p className="empty-list">За вашим запитом нічого не знайдено.</p>}

      {visibleArticles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </section>
  );
}
