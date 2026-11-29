import Link from "next/link";
import Emblem from "@/components/Emblem";
import CurrentDate from "@/components/CurrentDate";
import ThemeButton from "@/components/ThemeButton";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-row">
        <div>
          <Link href="/" className="brand">
            <Emblem size={44} />
            <span className="brand-name">
              <strong>IASA</strong>
              <small>Student Council</small>
            </span>
          </Link>
          <p>Студентська рада Інституту прикладного системного аналізу КПІ ім. Ігоря Сікорського.</p>
          <CurrentDate />
        </div>

        <nav>
          <ul className="footer-menu">
            <li>
              <Link href="/journal">Журнал</Link>
            </li>
            <li>
              <Link href="/about">Про студраду</Link>
            </li>
            <li>
              <Link href="/contacts">Контакти</Link>
            </li>
            <li>
              <ThemeButton />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
