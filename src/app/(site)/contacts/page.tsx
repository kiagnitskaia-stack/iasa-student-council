// Сторінка «Контакти»: адреса /contacts

import ContactForm from "@/components/ContactForm";

export default function ContactsPage() {
  return (
    <>
      <div className="page-intro">
        <h1>Контакти</h1>
        <p>Маєте питання чи ідею? Напишіть нам, і ми відповімо найближчим часом.</p>
      </div>

      {/* Дві колонки: ліворуч форма, праворуч посилання */}
      <div className="contacts">
        <section>
          <h2>Написати студраді</h2>
          <ContactForm />
        </section>

        <section>
          <h2>Де нас знайти</h2>
          <ul className="contact-links">
            <li>
              <span>Новини та анонси</span>
              <a href="https://t.me/example_iasa">Telegram-канал</a>
            </li>
            <li>
              <span>Пошта студради</span>
              <a href="mailto:studrada@example.com">studrada@example.com</a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
