// Адмінка сайту: адреса /studio. Тут редактори додають і змінюють статті, авторів і теми.

import { isSanityConfigured } from "@/sanity/env";
import Studio from "./Studio";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{ maxWidth: 560, margin: "80px auto", padding: "0 20px", fontFamily: "sans-serif", lineHeight: 1.6 }}>
        <h1>Sanity не підключено</h1>
        <p>
          Додайте NEXT_PUBLIC_SANITY_PROJECT_ID у файл .env.local і перезапустіть сайт. Докладніше в README, розділ «Як підключити Sanity».
        </p>
      </main>
    );
  }

  return <Studio />;
}
