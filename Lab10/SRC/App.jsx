import React, { useEffect, useState } from "react";
import model from "./model.cjs";
import { loadDatabase, saveDatabase, loadSession, saveSession } from "./storage";
import Header from "./components/Header.jsx";
import Catalog from "./components/Catalog.jsx";
import Auth from "./components/Auth.jsx";
import Profile from "./components/Profile.jsx";
import Admin from "./components/Admin.jsx";

const getRoute = () => window.location.hash.slice(1) || "/";
const navigate = route => { window.location.hash = route; };

export default function App() {
  const [db, setDb] = useState(loadDatabase);
  const [session, setSession] = useState(loadSession);
  const [route, setRoute] = useState(getRoute);
  const [notice, setNotice] = useState(null);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const user = model.getUser(db, session);

  useEffect(() => {
    const change = () => setRoute(getRoute());
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => { setStorageAvailable(saveDatabase(db)); }, [db]);
  useEffect(() => { saveSession(session); }, [session]);

  function update(next, message) {
    setDb(next);
    if (message) setNotice({ message, error: false });
  }
  function safeAction(action) {
    try { action(); } catch (e) { setNotice({ message: e.message, error: true }); }
  }
  function login(email, password) {
    const account = model.login(db, email, password);
    setSession(account.id); setNotice({ message: "Вы вошли в аккаунт.", error: false });
    navigate(account.role === "admin" ? "/admin" : "/profile");
  }
  function register(data) {
    const result = model.register(db, data);
    update(result.db, "Аккаунт создан. Добро пожаловать!");
    setSession(result.user.id); navigate("/profile");
  }
  function logout() {
    setSession(null); setNotice(null); navigate("/");
  }
  function join(eventId) {
    if (!user) { setNotice({ message: "Войдите или зарегистрируйтесь, чтобы участвовать.", error: false }); navigate("/login"); return; }
    safeAction(() => { update(model.joinEvent(db, user.id, eventId), "Вы записались на обмен!"); });
  }
  let page;
  if (route === "/" || route === "/catalog") {
    page = <Catalog events={db.events} user={user} onJoin={join} hero={route === "/"}/>;
  } else if (route === "/login" || route === "/register") {
    page = user ? <main className="container"><section className="panel"><h1>Вы уже вошли</h1><a href="#/profile">Перейти в личный кабинет</a></section></main> :
      <Auth key={route} registerMode={route === "/register"} onLogin={login} onRegister={register}/>;
  } else if (route === "/profile" && user) {
    page = <Profile key={user.id} db={db} user={user}
      onSave={data => update(model.editProfile(db, user.id, data), "Данные сохранены.")}
      onLeave={id => safeAction(() => update(model.leaveEvent(db, user.id, id), "Участие отменено."))}/>;
  } else if (route === "/admin" && user?.role === "admin") {
    page = <Admin db={db} actor={user}
      onEditUser={(id, data) => update(model.editUser(db, user.id, id, data), "Пользователь обновлён.")}
      onAddEvent={data => update(model.addEvent(db, user.id, data), "Новый обмен добавлен.")}
      onDraw={id => safeAction(() => update(model.drawEvent(db, user.id, id), "Жеребьёвка проведена."))}/>;
  } else if (route === "/profile" || route === "/admin") {
    page = <main className="container"><section className="panel"><h1>Доступ ограничен</h1><p>{user ? "Этот раздел доступен только администратору." : "Для просмотра раздела необходимо войти."}</p><a href={user ? "#/catalog" : "#/login"} className="button primary">{user ? "К обменам" : "Войти"}</a></section></main>;
  } else {
    page = <main className="container"><section className="panel"><h1>Страница не найдена</h1><a href="#/">На главную</a></section></main>;
  }
  return <>
    <Header user={user} route={route} onLogout={logout}/>
    {!storageAvailable && <div className="notice warning" role="status">Локальное хранилище недоступно. Изменения сохраняются только до перезагрузки.</div>}
    {notice && <div className={"notice " + (notice.error ? "notice-error" : "")} role={notice.error ? "alert" : "status"}><span>{notice.message}</span><button aria-label="Закрыть уведомление" onClick={() => setNotice(null)}>×</button></div>}
    {page}
    <footer><div className="container footer-inner"><span>✦ Анонимный Дед Мороз</span><span>Учебный проект · Вариант 10</span></div></footer>
  </>;
}
