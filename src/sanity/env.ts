// Дані підключення до Sanity. Їх беремо з файлу .env.local (див. .env.local.example).
// Якщо projectId порожній, сайт не звертається до Sanity і показує статті з src/data/articles.ts.

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

// true, якщо Sanity підключено
export const isSanityConfigured = projectId !== "";
