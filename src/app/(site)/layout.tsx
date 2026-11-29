// Каркас, спільний для всіх сторінок: шапка, зміст сторінки, підвал.
// Next.js сам підставляє потрібну сторінку на місце {children}.

import type { Metadata } from "next";
import { Roboto, Unbounded } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageScripts from "@/components/PageScripts";
import "@/styles/style.css";

// Шрифт для тексту (з брендбуку).
const bodyFont = Roboto({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  variable: "--font-body", // у CSS цей шрифт буде доступний як var(--font-body)
});

// Шрифт для заголовків. За брендбуком це Ermilov, але його файлу поки немає,
// тому беремо схожий Unbounded. Коли файл з'явиться — замінимо тут.
const displayFont = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
});

// Назва сайту у вкладці браузера та опис для пошукових систем.
export const metadata: Metadata = {
  title: "IASA Student Council",
  description: "Сайт студентської ради ІПСА: новини, гайди та зворотний зв'язок.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning прибирає зайве попередження, коли розширення браузера
    // дописують щось до тегу <html>. На решту сторінки не впливає.
    <html lang="uk" className={`${bodyFont.variable} ${displayFont.variable}`} suppressHydrationWarning>
      <body>
        <Header />
        <main className="page-width">{children}</main>
        <Footer />
        <PageScripts />
      </body>
    </html>
  );
}
