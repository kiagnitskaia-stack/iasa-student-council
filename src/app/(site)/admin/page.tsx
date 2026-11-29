"use client";
// Сторінка адміністратора: адреса /admin. Показує повідомлення, які надіслали через форму.
// Доступ перевіряє сама база (правила RLS у supabase/schema.sql): не-адміністратор отримає порожній список.

import { useEffect, useState } from "react";
import Link from "next/link";
import { useProfile } from "@/lib/useProfile";
import { supabase } from "@/lib/supabase";

type Message = {
  id: number;
  name: string;
  email: string;
  topic: string;
  message: string;
  created_at: string;
};

export default function AdminPage() {
  const profile = useProfile();
  const [messages, setMessages] = useState<Message[]>([]);

  // Коли з'ясувалося, що людина адміністратор, завантажуємо повідомлення (нові зверху)
  useEffect(() => {
    if (!supabase || !profile.isAdmin) return;
    supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => setMessages(data ?? []));
  }, [profile.isAdmin]);

  async function deleteMessage(id: number) {
    await supabase?.from("messages").delete().eq("id", id);
    setMessages(messages.filter((item) => item.id !== id));
  }

  return (
    <>
      <div className="page-intro">
        <h1>Повідомлення</h1>
        <p>Усе, що надіслали через форму на сторінці «Контакти».</p>
      </div>

      {profile.status === "loading" && <p>Завантаження...</p>}

      {profile.status === "guest" && (
        <p>
          Для цієї сторінки потрібно <Link href="/login">увійти</Link>.
        </p>
      )}

      {profile.status === "user" && !profile.isAdmin && <p>У вас немає доступу до цієї сторінки.</p>}

      {profile.isAdmin && messages.length === 0 && <p>Повідомлень поки немає.</p>}

      {profile.isAdmin && (
        <ul className="messages">
          {messages.map((item) => (
            <li key={item.id}>
              <p className="message-meta">
                {new Date(item.created_at).toLocaleString("uk-UA")} · {item.topic}
              </p>
              <p>
                <strong>{item.name}</strong> ({item.email})
              </p>
              <p>{item.message}</p>
              <button type="button" className="link-button" onClick={() => deleteMessage(item.id)}>
                Видалити
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
