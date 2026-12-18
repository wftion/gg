import React, { useState } from "react";
import model from "../model.cjs";
import { formatMoney, formatDate } from "./Catalog.jsx";

export default function Profile({ db, user, onSave, onLeave }) {
  const [error, setError] = useState("");
  function submit(event) {
    event.preventDefault();
    try { onSave(Object.fromEntries(new FormData(event.currentTarget))); setError(""); }
    catch (e) { setError(e.message); }
  }
  const enrolled = db.events.filter(event => event.participants.includes(user.id));
  return <main className="container">
    <h1>Личный кабинет</h1><p className="muted">Здравствуйте, {user.name}! Здесь ваши данные и обмены.</p>
    <div className="dashboard">
      <section className="panel">
        <h2>Мои данные</h2>
        <form onSubmit={submit} noValidate>
          <div className="field"><label htmlFor="profile-name">Имя</label><input id="profile-name" name="name" defaultValue={user.name} maxLength={80} required/></div>
          <div className="field"><label htmlFor="profile-email">Электронная почта</label><input id="profile-email" name="email" type="email" defaultValue={user.email} required/></div>
          <div className="field"><label htmlFor="profile-wish">Пожелания к подарку</label><textarea id="profile-wish" name="wish" defaultValue={user.wish} maxLength={500} placeholder="Что вы любите?"/></div>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" className="button primary">Сохранить данные</button>
        </form>
      </section>
      <section className="panel">
        <div className="panel-heading"><h2>Мои обмены</h2><a href="#/catalog" className="text-link">Все обмены →</a></div>
        {!enrolled.length && <div className="empty"><p>Вы пока не участвуете ни в одном обмене.</p><a className="button outline" href="#/catalog">Выбрать обмен</a></div>}
        {enrolled.map(event => {
          const recipient = model.getRecipient(db, user.id, event.id);
          return <article className="enrollment" key={event.id}>
            <span className={event.assignments ? "status closed" : "status"}>{event.assignments ? "Жеребьёвка проведена" : "Вы участвуете"}</span>
            <h3>{event.name}</h3><p className="muted">{formatDate(event.date)} · до {formatMoney(event.budget)}</p>
            {recipient ? <div className="recipient"><p className="eyebrow">Ваш получатель</p><h3>{recipient.name}</h3><p>{recipient.wish || "Получатель пока не оставил пожеланий."}</p></div> :
              <p>Получатель будет известен после жеребьёвки.</p>}
            {!event.assignments && <button className="button outline small" onClick={() => onLeave(event.id)}>Отменить участие</button>}
          </article>;
        })}
      </section>
    </div>
  </main>;
}
