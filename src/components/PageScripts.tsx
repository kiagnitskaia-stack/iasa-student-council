"use client";
// Невеликі дії з DOM, які виконуються на кожній сторінці:
//   1. знаходимо всі елементи з класом .page-intro і змінюємо їм стиль;
//   2. додаємо в кінець <main> новий абзац з підказкою;
//   3. стрілки ↑ і ↓ на клавіатурі змінюють розмір шрифту.
// Сам компонент нічого не малює, тому повертає null.

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const MIN_FONT_SIZE = 12;
const MAX_FONT_SIZE = 24;

export default function PageScripts() {
  // Адреса поточної сторінки. Коли вона змінюється, пункти 1 і 2 виконуються знову.
  const pathname = usePathname();

  useEffect(() => {
    // 1. Біля вступу сторінки (заголовок і опис) малюємо жовту смужку
    const intros = document.querySelectorAll<HTMLElement>(".page-intro");
    intros.forEach((intro) => {
      intro.style.borderLeft = "4px solid var(--color-yellow)";
      intro.style.paddingLeft = "1.25rem";
    });

    // 2. Створюємо абзац і додаємо його в кінець main
    const tip = document.createElement("p");
    tip.className = "page-tip";
    tip.textContent = "Підказка: стрілки ↑ і ↓ на клавіатурі змінюють розмір шрифту.";
    document.querySelector("main")?.append(tip);

    // Коли користувач іде на іншу сторінку, прибираємо абзац, щоб він не дублювався
    return () => tip.remove();
  }, [pathname]);

  useEffect(() => {
    // 3. Розмір шрифту сторінки: стартуємо з 16 пікселів
    let fontSize = 16;

    function changeFontSize(event: KeyboardEvent) {
      // У полях форми стрілки потрібні для іншого (вибір у списку, рух курсора)
      const target = event.target as HTMLElement;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      if (event.key === "ArrowUp" && fontSize < MAX_FONT_SIZE) fontSize += 1;
      else if (event.key === "ArrowDown" && fontSize > MIN_FONT_SIZE) fontSize -= 1;
      else return;

      document.documentElement.style.fontSize = fontSize + "px";
    }

    window.addEventListener("keydown", changeFontSize);
    return () => window.removeEventListener("keydown", changeFontSize);
  }, []);

  return null;
}
