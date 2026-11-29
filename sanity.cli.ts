// Налаштування командного рядка Sanity (потрібне для імпорту початкових статей).
// Адресу проєкту беремо з .env.local, щоб не записувати її у двох місцях.

import { defineCliConfig } from "sanity/cli";

try {
  process.loadEnvFile(".env.local");
} catch {
  // файлу .env.local ще немає, це нормально
}

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  },
});
