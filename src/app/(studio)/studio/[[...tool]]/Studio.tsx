"use client";
// Редактор Sanity Studio, який працює в браузері.

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity/config";

export default function Studio() {
  return <NextStudio config={config} />;
}
