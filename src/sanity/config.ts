// Налаштування Sanity Studio: у якому проєкті працюємо і які дані редагуємо.
// Studio відкривається на сторінці /studio нашого сайту.

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./env";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "default",
  title: "IASA Student Council",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
