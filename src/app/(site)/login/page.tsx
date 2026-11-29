// Вхід і реєстрація: адреса /login

import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <>
      <div className="page-intro">
        <h1>Вхід</h1>
        <p>Увійдіть або створіть акаунт, щоб користуватися сайтом студради.</p>
      </div>

      <section className="auth-box">
        <h2>Ваш акаунт</h2>
        <AuthForm />
      </section>
    </>
  );
}
