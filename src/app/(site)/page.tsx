// Головна сторінка: адреса /

import Link from "next/link";
import Emblem from "@/components/Emblem";
import ArticleCard from "@/components/ArticleCard";
import { getArticles, getCategories } from "@/lib/articles";

export default async function HomePage() {
  const articles = await getArticles();
  const categories = await getCategories();

  return (
    <>
      <section className="hero">
        <div>
          {/* {" "} — пробіл між словами, щоб заголовок читався як «Студрада ІПСА», а не «СтудрадаІПСА» */}
          <h1>
            Студрада{" "}
            <br />
            ІПСА
          </h1>
          <p className="hero-text">
            Новини, гайди для першокурсників і контакти відділів в одному місці. Шукайте відповідь
            у журналі або напишіть нам напряму.
          </p>
          <div className="buttons">
            <Link href="/journal" className="button">
              Читати журнал
            </Link>
            <Link href="/contacts" className="button button-outline">
              Написати студраді
            </Link>
          </div>
        </div>

        <Emblem className="hero-image" size={900} alt="Емблема ІПСА: дві переплетені орбіти" />
      </section>

      <section className="section">
        <h2>Про що пишемо</h2>
        <ul className="topics">
          {[...new Set(categories)].map((category) => (
            <li key={category}>
              <Link href="/journal">{category}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="section-title-row">
          <h2>Нові матеріали</h2>
          <Link href="/journal">Усі матеріали</Link>
        </div>

        {/* Ліворуч найновіша стаття, праворуч дві наступні */}
        <div className="latest">
          <div className="latest-main">
            <ArticleCard article={articles[0]} />
          </div>
          <div className="latest-side">
            <ArticleCard article={articles[1]} />
            <ArticleCard article={articles[2]} />
          </div>
        </div>
      </section>
    </>
  );
}
