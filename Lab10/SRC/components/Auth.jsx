import React, { useState } from "react";

export default function Auth({ registerMode, onLogin, onRegister }) {
  const [error, setError] = useState("");
  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      if (registerMode) {
        if (data.password !== data.confirm) throw new Error("Пароли не совпадают.");
        onRegister(data);
      } else onLogin(data.email, data.password);
    } catch (e) { setError(e.message); }
  }
  return <main className="container auth-layout">
    <section className="auth-card">
      <a href="#/" className="back">← На главную</a>
      <h1>{registerMode ? "Создать аккаунт" : "С возвращением!"}</h1>
      <p className="muted">{registerMode ? "Участвуйте в обменах и получайте новогодние сюрпризы." : "Войдите, чтобы управлять своими обменами."}</p>
      <form onSubmit={submit} noValidate>
        {registerMode && <div className="field"><label htmlFor="auth-name">Имя</label><input id="auth-name" name="name" autoComplete="name" required maxLength={80}/></div>}
        <div className="field"><label htmlFor="auth-email">Электронная почта</label><input id="auth-email" name="email" type="email" autoComplete="email" placeholder="name@example.com" required/></div>
        <div className="field"><label htmlFor="auth-password">Пароль</label><input id="auth-password" name="password" type="password" autoComplete={registerMode ? "new-password" : "current-password"} minLength={8} required/></div>
        {registerMode && <div className="field"><label htmlFor="auth-confirm">Повторите пароль</label><input id="auth-confirm" name="confirm" type="password" autoComplete="new-password" required/></div>}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="button primary full" type="submit">{registerMode ? "Зарегистрироваться" : "Войти"}</button>
      </form>
      <p className="auth-switch">{registerMode ? "Уже есть аккаунт? " : "Ещё нет аккаунта? "}<a href={registerMode ? "#/login" : "#/register"}>{registerMode ? "Войти" : "Регистрация"}</a></p>
    </section>
  </main>;
}
