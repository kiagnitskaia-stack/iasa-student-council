-- Таблиця повідомлень із форми зворотного зв'язку.
-- Виконайте цей файл у Supabase: SQL Editor → New query → вставити → Run.

create table messages (
  id         bigint generated always as identity primary key,
  name       text not null,
  email      text not null,
  topic      text not null,
  message    text not null,
  created_at timestamptz not null default now()
);

-- Вмикаємо правила доступу (RLS). Без правил ніхто нічого не зможе робити з таблицею.
alter table messages enable row level security;

-- Правило: надсилати повідомлення може будь-хто (також без входу на сайт).
-- Правила на читання немає, тому прочитати повідомлення можна лише в панелі Supabase.
create policy "Anyone can send a message"
  on messages for insert
  to anon, authenticated
  with check (true);

-- ---------------------------------------------------------------
-- Профілі користувачів і адміністратори
-- ---------------------------------------------------------------

-- Для кожного користувача Supabase Auth тут буде один рядок із прапорцем is_admin.
create table profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  is_admin   boolean not null default false,
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;

-- Кожен бачить лише власний профіль.
-- Правил на зміну немає, тому через сайт стати адміністратором неможливо.
create policy "Users can read own profile"
  on profiles for select
  to authenticated
  using (id = auth.uid());

-- Профіль створюється автоматично, коли хтось реєструється.
create function handle_new_user() returns trigger
  language plpgsql
  security definer set search_path = public
as $$
begin
  insert into profiles (id, email) values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- Профілі для тих, хто зареєструвався ще до цього файлу.
insert into profiles (id, email) select id, email from auth.users on conflict do nothing;

-- Адміністратори можуть читати й видаляти повідомлення з форми.
create policy "Admins can read messages"
  on messages for select
  to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin));

create policy "Admins can delete messages"
  on messages for delete
  to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin));

-- Щоб зробити людину адміністратором, виконайте окремо (підставте її пошту):
--   update profiles set is_admin = true where email = 'admin@example.com';
