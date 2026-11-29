// Підключення до Supabase. Адреса й ключ беруться з файлу .env.local (див. .env.local.example).
// Якщо ключів немає, supabase дорівнює null, і сайт працює далі, просто без бази даних.

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = url && key ? createClient(url, key) : null;
