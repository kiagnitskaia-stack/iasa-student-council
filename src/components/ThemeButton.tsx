"use client";
// Кнопка «Змінити тему». Перемикає клас light-theme на всій сторінці
// і запам'ятовує вибір у LocalStorage, щоб тема не скидалась після оновлення.

import { useEffect, useState } from "react";

export default function ThemeButton() {
  const [isLight, setIsLight] = useState(false);

  // Після завантаження сторінки дістаємо збережену тему
  useEffect(() => {
    if (localStorage.getItem("theme") === "light") {
      setIsLight(true);
      document.documentElement.classList.add("light-theme");
    }
  }, []);

  function toggleTheme() {
    const nextIsLight = !isLight;
    setIsLight(nextIsLight);
    document.documentElement.classList.toggle("light-theme", nextIsLight);
    localStorage.setItem("theme", nextIsLight ? "light" : "dark");
  }

  return (
    <button type="button" className="theme-button" onClick={toggleTheme}>
      {isLight ? "Темна тема" : "Світла тема"}
    </button>
  );
}
