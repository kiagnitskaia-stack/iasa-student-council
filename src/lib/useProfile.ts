"use client";
// Хук: хто зараз користується сайтом. Повертає стан входу, пошту й чи є людина адміністратором.

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Profile = {
  status: "loading" | "guest" | "user"; // loading — ще перевіряємо, guest — не ввійшов, user — ввійшов
  email: string;
  isAdmin: boolean;
};

export function useProfile(): Profile {
  const [profile, setProfile] = useState<Profile>({ status: "loading", email: "", isAdmin: false });

  useEffect(() => {
    if (!supabase) {
      setProfile({ status: "guest", email: "", isAdmin: false });
      return;
    }
    const client = supabase;

    // Дізнаємося, хто ввійшов, і чи прапорець is_admin увімкнено в його профілі
    async function load(userId?: string, email?: string) {
      if (!userId) {
        setProfile({ status: "guest", email: "", isAdmin: false });
        return;
      }
      const { data } = await client.from("profiles").select("is_admin").eq("id", userId).maybeSingle();
      setProfile({ status: "user", email: email ?? "", isAdmin: data?.is_admin === true });
    }

    client.auth.getSession().then(({ data }) => load(data.session?.user.id, data.session?.user.email));
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      load(session?.user.id, session?.user.email);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return profile;
}
