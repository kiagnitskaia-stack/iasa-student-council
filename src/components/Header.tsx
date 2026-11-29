"use client";
// "use client" означає, що цей компонент працює в браузері.
// Шапка запам'ятовує: відкрите мобільне меню чи ні, і на який пункт зараз наведено мишу.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AccountLink from "@/components/AccountLink";
import Emblem from "@/components/Emblem";

// Пункти меню: що написано і куди веде
const menuLinks = [
  { text: "Головна", href: "/" },
  { text: "Журнал", href: "/journal" },
  { text: "Про студраду", href: "/about" },
  { text: "Контакти", href: "/contacts" },
];

export default function Header() {
  // isMenuOpen — чи відкрите меню зараз. setIsMenuOpen — змінює це значення.
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // hoveredHref — адреса пункту, на який наведено мишу (порожньо, якщо ні на який)
  const [hoveredHref, setHoveredHref] = useState("");
  // Адреса сторінки, на якій ми зараз
  const pathname = usePathname();

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // Яку підсвітку має пункт меню: is-hovered (мишка зверху) або is-current (ми на цій сторінці)
  function getLinkClass(href: string) {
    if (href === hoveredHref) return "is-hovered";
    // Журнал лишається підсвіченим і на сторінках статей (/journal/...), тому дивимося на початок адреси
    if (href === "/" ? pathname === "/" : pathname.startsWith(href)) return "is-current";
    return "";
  }

  return (
    <header className="site-header">
      <div className="page-width header-row">
        <Link href="/" className="brand" onClick={closeMenu}>
          <Emblem size={44} />
          <span className="brand-name">
            <strong>IASA</strong>
            <small>Student Council</small>
          </span>
        </Link>

        <nav>
          {/* Ця кнопка видна лише на телефоні */}
          <button type="button" className="menu-button" onClick={toggleMenu} aria-expanded={isMenuOpen}>
            {isMenuOpen ? "Закрити" : "Меню"}
          </button>

          {/* Клас is-open показує меню на телефоні (див. components.css) */}
          <ul className={isMenuOpen ? "main-menu is-open" : "main-menu"}>
            {menuLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={getLinkClass(link.href)}
                  onClick={closeMenu}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onMouseLeave={() => setHoveredHref("")}
                >
                  {link.text}
                </Link>
              </li>
            ))}
            <li>
              <AccountLink onNavigate={closeMenu} />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
