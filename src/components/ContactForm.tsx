"use client";
// Форма зворотного зв'язку з перевіркою полів на JavaScript.

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactForm() {
  // Що зараз написано в полях
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Питання");
  const [message, setMessage] = useState("");

  // Тексти помилок (порожній текст означає, що помилки немає)
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  const [status, setStatus] = useState(""); // повідомлення під кнопкою
  const [isSending, setIsSending] = useState(false);

  // Якщо людина вже писала нам, підставляємо її ім'я, збережене в браузері (LocalStorage)
  useEffect(() => {
    const savedName = localStorage.getItem("userName");
    if (savedName) setName(savedName);
  }, []);

  // Перевіряє поля. Повертає true, якщо все заповнено правильно.
  function checkFields() {
    const nameText = name.trim().length < 3 ? "Ім'я має містити щонайменше 3 символи" : "";
    // Пошта має виглядати як name@example.com: є @ і крапка після нього
    const emailOk = email.includes("@") && email.split("@")[1].includes(".");
    const emailText = emailOk ? "" : "Вкажіть пошту у форматі name@example.com";
    const messageText = message.trim().length < 10 ? "Напишіть хоча б 10 символів" : "";

    setNameError(nameText);
    setEmailError(emailText);
    setMessageError(messageText);

    return nameText === "" && emailText === "" && messageText === "";
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // браузер не відправляє форму сам
    setStatus("");

    if (!checkFields()) return;

    setIsSending(true);
    console.log("Дані форми:", { name, email, topic, message });

    if (supabase) {
      const { error } = await supabase.from("messages").insert({ name, email, topic, message });
      if (error) {
        setStatus("Не вдалося надіслати повідомлення. Спробуйте пізніше.");
        setIsSending(false);
        return;
      }
      setStatus("Форма успішно надіслана!");
    } else {
      setStatus("Форма успішно надіслана! (Supabase не підключено, тому повідомлення лише виведено в консоль.)");
    }

    // Запам'ятовуємо ім'я і очищаємо решту полів
    localStorage.setItem("userName", name);
    setEmail("");
    setMessage("");
    setIsSending(false);
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Ім'я</label>
        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={nameError ? "has-error" : ""} />
        {nameError && <p className="field-error">{nameError}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">Електронна пошта</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={emailError ? "has-error" : ""} />
        {emailError && <p className="field-error">{emailError}</p>}
      </div>

      <div className="field">
        <label htmlFor="topic">Тема</label>
        <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>Питання</option>
          <option>Пропозиція</option>
          <option>Хочу допомогти</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">Повідомлення</label>
        <textarea id="message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} className={messageError ? "has-error" : ""} />
        {messageError && <p className="field-error">{messageError}</p>}
      </div>

      <button type="submit" className="button" disabled={isSending}>
        Надіслати повідомлення
      </button>

      {status && <p className="form-success" role="status">{status}</p>}
    </form>
  );
}
