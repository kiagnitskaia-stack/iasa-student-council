"use client";
// Форма входу й реєстрації через Supabase Auth.
// Пароль іде в Supabase, на нашому сайті він ніде не зберігається.

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthForm() {
  const [isRegister, setIsRegister] = useState(false); // false — вхід, true — реєстрація
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSending, setIsSending] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!supabase) {
      setError("Supabase не підключено. Додайте ключі у файл .env.local (див. README).");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Вкажіть пошту у форматі name@example.com");
      return;
    }
    if (password.length < 6) {
      setError("Пароль має містити щонайменше 6 символів");
      return;
    }

    setIsSending(true);

    if (isRegister) {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
      } else if (data.session) {
        router.push("/"); // Supabase одразу впустив користувача
      } else {
        // Якщо в Supabase увімкнено підтвердження пошти, спершу треба відкрити лист
        setNotice("Реєстрація майже завершена: перейдіть за посиланням у листі, який ми надіслали на вашу пошту.");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError("Невірна пошта або пароль");
      } else {
        router.push("/");
      }
    }

    setIsSending(false);
  }

  function switchMode() {
    setIsRegister(!isRegister);
    setError("");
    setNotice("");
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="auth-email">Електронна пошта</label>
        <input id="auth-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="auth-password">Пароль</label>
        <input id="auth-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>

      {error && <p className="field-error" role="alert">{error}</p>}
      {notice && <p className="form-success" role="status">{notice}</p>}

      <button type="submit" className="button" disabled={isSending}>
        {isRegister ? "Зареєструватися" : "Увійти"}
      </button>

      <button type="button" className="link-button" onClick={switchMode}>
        {isRegister ? "Уже є акаунт? Увійти" : "Немає акаунта? Зареєструватися"}
      </button>
    </form>
  );
}
