"use client";
// Останній пункт меню. Якщо користувач не увійшов, це посилання «Увійти».
// Якщо увійшов: його пошта й кнопка «Вийти».

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AccountLink({ onNavigate }: { onNavigate: () => void }) {
  // Пошта користувача, який увійшов (порожньо, якщо ніхто не увійшов)
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!supabase) return;

    // Запитуємо в Supabase, чи є вхід, який лишився з попереднього візиту
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? "");
    });

    // Далі слухаємо зміни: людина увійшла або вийшла
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? "");
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function logOut() {
    await supabase?.auth.signOut();
    onNavigate();
  }

  if (!email) {
    return (
      <Link href="/login" onClick={onNavigate}>
        Увійти
      </Link>
    );
  }

  return (
    <span className="account">
      <Link href="/profile" className="account-email" onClick={onNavigate}>
        {email}
      </Link>
      <button type="button" className="account-logout" onClick={logOut}>
        Вийти
      </button>
    </span>
  );
}
