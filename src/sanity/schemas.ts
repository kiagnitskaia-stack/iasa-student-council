// Опис того, які дані редактор вводить у Sanity Studio: автор, тема й стаття.
// Studio сама малює форми за цим описом. Щоб додати нове поле, допишіть його в defineField.

import { defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "Автор",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Ім'я та прізвище", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Адреса сторінки автора",
      description: "Частина адреси після /authors/. Натисніть Generate.",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "role", title: "Посада в студраді", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "telegram", title: "Посилання на Telegram", type: "url" }),
    defineField({ name: "photo", title: "Фото", type: "image", options: { hotspot: true } }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});

export const category = defineType({
  name: "category",
  title: "Тема",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Назва", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "order",
      title: "Порядок на сайті",
      description: "Теми йдуть від меншого числа до більшого.",
      type: "number",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "order" } },
});

export const article = defineType({
  name: "article",
  title: "Стаття",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Заголовок", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Адреса статті",
      description: "Частина адреси після /journal/. Натисніть Generate, щоб створити її із заголовка.",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Короткий опис",
      description: "Показується на картці статті.",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Тема",
      type: "reference",
      to: [{ type: "category" }],
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "author", title: "Автор", type: "reference", to: [{ type: "author" }], validation: (rule) => rule.required() }),
    defineField({ name: "date", title: "Дата публікації", type: "date", validation: (rule) => rule.required() }),
    defineField({
      name: "cover",
      title: "Обкладинка",
      description: "Необов'язково. Якщо не додати, сайт візьме обкладинку за темою.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "paragraphs",
      title: "Текст статті",
      description: "Кожен абзац окремим пунктом.",
      type: "array",
      of: [{ type: "text", rows: 4 }],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  orderings: [{ title: "Спочатку нові", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "cover" } },
});

export const schemaTypes = [article, author, category];
