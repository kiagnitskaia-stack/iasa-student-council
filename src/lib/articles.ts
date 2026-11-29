// Звідси сторінки беруть статті й теми.
// Якщо Sanity підключено (є projectId в .env.local), дані йдуть із нього.
// Якщо ні, беремо демонстраційні дані з src/data/articles.ts, і сайт працює так само.

import type { SanityImageSource } from "@sanity/image-url";
import { articles as localArticles, categories as localCategories, type Article, type Author } from "@/data/articles";
import { imageUrl, sanityFetch } from "@/lib/sanity";
import { isSanityConfigured } from "@/sanity/env";

// Обкладинка за темою, якщо в статті немає власної
const coverByCategory: Record<string, string> = {
  Студрада: "/images/covers/studrada.svg",
  Вибіркові: "/images/covers/electives.svg",
  Навчання: "/images/covers/study.svg",
  Абітурієнту: "/images/covers/applicants.svg",
  Івенти: "/images/covers/events.svg",
};
const defaultCover = "/images/covers/studrada.svg";

// Те, що повертає Sanity для статті
type SanityArticle = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  cover?: SanityImageSource;
  paragraphs: string[];
  author: { slug: string; name: string; role: string; telegram?: string; photo?: SanityImageSource };
};

// Які поля статті просимо в Sanity (мова запитів GROQ)
const articleFields = `
  "slug": slug.current,
  title,
  summary,
  "category": category->title,
  date,
  cover,
  paragraphs,
  "author": author->{ "slug": slug.current, name, role, telegram, photo }
`;

// «Анна Коваленко» → «АК» (перші літери імені й прізвища)
function getInitials(name: string) {
  const words = name.split(" ");
  let initials = words[0][0];
  if (words.length > 1) initials += words[1][0];
  return initials.toUpperCase();
}

// «2026-11-20» → «20 листопада 2026»
function formatDate(date: string) {
  const text = new Date(date).toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" });
  return text.replace(" р.", ""); // браузер дописує « р.» в кінці, а нам воно не потрібне
}

// Скільки хвилин читати. Вважаємо, що людина читає 200 слів на хвилину.
function getMinutes(paragraphs: string[]) {
  const wordCount = paragraphs.join(" ").split(" ").length;
  const minutes = Math.round(wordCount / 200);
  return minutes < 1 ? 1 : minutes;
}

// Перетворює статтю з Sanity на ту саму форму, яку мають демонстраційні статті
function toArticle(item: SanityArticle): Article {
  return {
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    category: item.category,
    cover: item.cover ? imageUrl(item.cover, 1200, 630) : (coverByCategory[item.category] ?? defaultCover),
    date: formatDate(item.date),
    minutes: getMinutes(item.paragraphs),
    paragraphs: item.paragraphs,
    author: {
      slug: item.author.slug,
      name: item.author.name,
      initials: getInitials(item.author.name),
      role: item.author.role,
      telegram: item.author.telegram ?? "",
      photo: item.author.photo ? imageUrl(item.author.photo, 112, 112) : undefined,
    },
  };
}

// Усі статті, нові зверху
export async function getArticles(): Promise<Article[]> {
  if (!isSanityConfigured) return localArticles;
  const items = await sanityFetch<SanityArticle[]>(`*[_type == "article"] | order(date desc){${articleFields}}`);
  return items.map(toArticle);
}

// Одна стаття за адресою або undefined, якщо такої немає
export async function getArticle(slug: string): Promise<Article | undefined> {
  if (!isSanityConfigured) return localArticles.find((item) => item.slug === slug);
  const item = await sanityFetch<SanityArticle | null>(`*[_type == "article" && slug.current == $slug][0]{${articleFields}}`, { slug });
  return item ? toArticle(item) : undefined;
}

// Теми журналу
export async function getCategories(): Promise<string[]> {
  if (!isSanityConfigured) return localCategories;
  const items = await sanityFetch<{ title: string }[]>(`*[_type == "category"] | order(order asc){ title }`);
  return items.map((item) => item.title);
}

// Автор за адресою його сторінки і всі його статті (нові зверху)
export async function getAuthor(slug: string): Promise<{ author: Author; articles: Article[] } | undefined> {
  const articles = (await getArticles()).filter((item) => item.author.slug === slug);
  if (articles.length === 0) return undefined;
  return { author: articles[0].author, articles };
}
