"use client";
// Особистий кабінет: адреса /profile. Показує, хто ввійшов, і дає вийти.

import Link from "next/link";
import { useProfile } from "@/lib/useProfile";
import { supabase } from "@/lib/supabase";

export default function ProfilePage() {
  const profile = useProfile();

  async function logOut() {
    await supabase?.auth.signOut();
  }

  return (
    <>
      <div className="page-intro">
        <h1>Мій профіль</h1>
      </div>

      {profile.status === "loading" && <p>Завантаження...</p>}

      {profile.status === "guest" && (
        <p>
          Ви не ввійшли. <Link href="/login">Увійти або зареєструватися</Link>
        </p>
      )}

      {profile.status === "user" && (
        <section className="profile-box">
          <dl>
            <dt>Пошта</dt>
            <dd>{profile.email}</dd>
            <dt>Роль</dt>
            <dd>{profile.isAdmin ? "Адміністратор" : "Користувач"}</dd>
          </dl>

          {profile.isAdmin && (
            <ul className="profile-links">
              <li>
                <Link href="/admin">Повідомлення з форми</Link>
              </li>
              <li>
                <a href="/studio">Редагувати статті (Sanity Studio)</a>
              </li>
            </ul>
          )}

          <button type="button" className="button button-outline" onClick={logOut}>
            Вийти
          </button>
        </section>
      )}
    </>
  );
}
