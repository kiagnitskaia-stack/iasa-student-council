// Звернення до Sanity: запит даних і створення адрес для картинок.
// Клієнт створюється лише тоді, коли він потрібен: без projectId Sanity не викликається взагалі.

import { createClient } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "@/sanity/env";

// Запитує дані. Сайт запам'ятовує відповідь на хвилину, тому нова стаття
// з'являється на сайті не пізніше ніж за 60 секунд після публікації в Studio.
export function sanityFetch<T>(query: string, params: Record<string, string> = {}) {
  const client = createClient({ projectId, dataset, apiVersion: "2025-01-01", useCdn: true });
  return client.fetch<T>(query, params, { next: { revalidate: 60 } });
}

// Адреса картинки із заданими розмірами
export function imageUrl(source: SanityImageSource, width: number, height: number) {
  const builder = createImageUrlBuilder({ projectId, dataset });
  return builder.image(source).width(width).height(height).fit("crop").url();
}
