import React, { useState } from "react";
import { formatMoney, formatDate } from "./Catalog.jsx";

function UserEditor({ user, actorId, onSave, onCancel }) {
  const [error, setError] = useState("");
  function submit(event) {
    event.preventDefault();
    try { onSave(user.id, Object.fromEntries(new FormData(event.currentTarget))); }
    catch (e) { setError(e.message); }
  }
  return <form className="edit-user" onSubmit={submit} noValidate>
    <h3>Редактирование: {user.name}</h3>
    <div className="field"><label htmlFor="admin-name">Имя</label><input id="admin-name" name="name" defaultValue={user.name} maxLength={80} required/></div>
    <div className="field"><label htmlFor="admin-email">Электронная почта</label><input id="admin-email" name="email" type="email" defaultValue={user.email} required/></div>
    <div className="field"><label htmlFor="admin-wish">Пожелание</label><textarea id="admin-wish" name="wish" defaultValue={user.wish} maxLength={500}/></div>
    <div className="field"><label htmlFor="admin-role">Роль</label><select id="admin-role" name="role" defaultValue={user.role} disabled={actorId === user.id}><option value="user">Участник</option><option value="admin">Администратор</option></select></div>
    {error && <p className="error" role="alert">{error}</p>}
    <div className="actions"><button type="submit" className="button primary">Сохранить пользователя</button><button type="button" className="button outline" onClick={onCancel}>Отмена</button></div>
  </form>;
}
export default function Admin({ db, actor, onEditUser, onAddEvent, onDraw }) {
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  function add(event) {
    event.preventDefault();
    try { onAddEvent(Object.fromEntries(new FormData(event.currentTarget))); event.currentTarget.reset(); setError(""); }
    catch (e) { setError(e.message); }
  }
  const edited = db.users.find(user => user.id === editingId);
  return <main className="container">
    <h1>Панель администратора</h1><p className="muted">Управление пользователями, услугами и жеребьёвкой.</p>
    <div className="stats"><div><strong>{db.users.length}</strong><span>Пользователи</span></div><div><strong>{db.events.length}</strong><span>Обмены</span></div><div><strong>{db.events.reduce((sum, item) => sum + item.participants.length, 0)}</strong><span>Записи на обмены</span></div></div>
    <div className="dashboard">
      <section className="panel">
        <h2>Добавить услугу</h2>
        <form onSubmit={add} noValidate>
          <div className="field"><label htmlFor="event-name">Название обмена</label><input id="event-name" name="name" maxLength={100} required/></div>
          <div className="field"><label htmlFor="event-category">Категория</label><input id="event-category" name="category" maxLength={40} required/></div>
          <div className="field"><label htmlFor="event-description">Описание</label><textarea id="event-description" name="description" maxLength={500} required/></div>
          <div className="field"><label htmlFor="event-date">Дата обмена</label><input id="event-date" name="date" type="date" required/></div>
          <div className="field"><label htmlFor="event-budget">Бюджет подарка, ₽</label><input id="event-budget" name="budget" type="number" min="1" max="1000000" step="1" required/></div>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" className="button primary">Добавить обмен</button>
        </form>
      </section>
      <section className="panel">
        <h2>Управление пользователями</h2>
        <ul className="user-list">{db.users.map(user => <li key={user.id}>
          <div><strong>{user.name}</strong><span>{user.email}</span><span className="muted">{user.role === "admin" ? "Администратор" : "Участник"}</span></div>
          <button className="button outline small" aria-label={"Редактировать: " + user.name} onClick={() => setEditingId(user.id)}>Изменить</button>
        </li>)}</ul>
        {edited && <UserEditor key={edited.id} user={edited} actorId={actor.id} onCancel={() => setEditingId(null)}
          onSave={(targetId, data) => { onEditUser(targetId, data); setEditingId(null); }}/>}
      </section>
    </div>
    <section className="panel admin-events">
      <h2>Обмены и жеребьёвка</h2>
      <div className="admin-event-list">{db.events.map(event => <article key={event.id}>
        <div><h3>{event.name}</h3><p className="muted">{formatDate(event.date)} · до {formatMoney(event.budget)} · участников: {event.participants.length}</p></div>
        {event.assignments ? <span className="status closed">Жеребьёвка проведена</span> : <button className="button outline" disabled={event.participants.length < 2}
          aria-label={"Провести жеребьёвку: " + event.name} onClick={() => onDraw(event.id)}>Провести жеребьёвку</button>}
      </article>)}</div>
      <p className="muted">Жеребьёвка доступна от двух участников. После неё запись закрывается, а каждый участник видит только своего получателя.</p>
    </section>
  </main>;
}
