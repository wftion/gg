import React from "react";

export default function Header({ user, route, onLogout }) {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#/" className="brand"><span className="brand-mark" aria-hidden="true">✦</span><span>Анонимный<br/>Дед Мороз</span></a>
        <nav className="nav" aria-label="Основное меню">
          <a href="#/catalog" aria-current={route === "/catalog" ? "page" : undefined}>Обмены подарками</a>
          {user && <a href="#/profile" aria-current={route === "/profile" ? "page" : undefined}>Личный кабинет</a>}
          {user?.role === "admin" && <a href="#/admin" aria-current={route === "/admin" ? "page" : undefined}>Администрирование</a>}
        </nav>
        <div className="header-actions">
          {user ? <><span className="user-label">{user.name}</span><button className="button outline small" onClick={onLogout}>Выйти</button></> :
            <><a href="#/login" className="button outline small">Войти</a><a href="#/register" className="button primary small">Регистрация</a></>}
        </div>
      </div>
    </header>
  );
}
