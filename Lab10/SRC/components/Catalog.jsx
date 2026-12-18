import React from "react";
export const formatMoney = value => new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 }).format(value);
export const formatDate = date => new Date(date + "T12:00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });

function GiftArtwork() {
  return <div className="gift-art" aria-hidden="true"><div className="orbit"></div><span className="spark spark-one">✦</span><span className="spark spark-two">✧</span><span className="spark spark-three">✦</span>
    <div className="gift gift-back"><i className="bow"/><i className="ribbon"/></div>
    <div className="gift gift-front"><i className="bow"/><i className="ribbon"/></div>
    <div className="gift gift-mini"><i className="bow"/><i className="ribbon"/></div>
  </div>;
}

export default function Catalog({ events, user, onJoin, hero }) {
  return (
    <main className="container">
      {hero && <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">Праздничный обмен подарками</span>
          <h1>Подарите кому-то<br/> маленькое чудо.</h1>
          <p>Выберите новогодний обмен, поделитесь своими пожеланиями и узнайте, кому предстоит подготовить рождественский сюрприз.</p>
          <a className="button light" href="#/catalog">Выбрать обмен <span aria-hidden="true">→</span></a>
        </div>
        <GiftArtwork />
      </section>}
      <section className="catalog">
        <div className="section-heading"><div>{hero ? <h2 className="section-title">Обмены подарками</h2> : <h1>Обмены подарками</h1>}<p className="muted">Выберите подходящий формат и бюджет подарка.</p></div><span className="count">Обменов: {events.length}</span></div>
        {events.length === 0 && <p className="empty">Скоро здесь появятся новые обмены.</p>}
        <div className="event-grid">
          {events.map((event, index) => {
            const joined = user && event.participants.includes(user.id);
            return <article className="event-card" key={event.id}>
              <div className={"event-cover cover-" + index % 3}><span className="category">{event.category}</span><div className="cover-gift" aria-hidden="true">{["🎁","📚","🕯️"][index % 3]}</div><span className="cover-spark" aria-hidden="true">✦</span></div>
              <div className="event-body">
                <span className={event.assignments ? "status closed" : "status"}>{event.assignments ? "Жеребьёвка проведена" : "Открыта запись"}</span>
                <h2>{event.name}</h2><p className="description">{event.description}</p>
                <dl className="facts"><div><dt>Дата обмена</dt><dd>{formatDate(event.date)}</dd></div><div><dt>Бюджет подарка</dt><dd>до {formatMoney(event.budget)}</dd></div><div><dt>Участники</dt><dd>{event.participants.length}</dd></div></dl>
                {joined ? <a href="#/profile" className="button outline full">Моё участие</a> :
                  event.assignments ? <button className="button outline full" disabled>Запись закрыта</button> :
                  user?.role === "admin" ? <a href="#/admin" className="button outline full">Управлять обменом</a> :
                  <button className="button primary full" onClick={() => onJoin(event.id)}>Участвовать</button>}
              </div>
            </article>;
          })}
        </div>
      </section>
      {hero && <section className="how"><h2>Как это работает</h2><div className="steps"><div><span>1</span><h3>Выберите обмен</h3><p>Зарегистрируйтесь и присоединитесь к интересному формату.</p></div><div><span>2</span><h3>Напишите пожелание</h3><p>Расскажите о своих интересах в личном кабинете.</p></div><div><span>3</span><h3>Подготовьте подарок</h3><p>После жеребьёвки вы увидите только своего получателя.</p></div></div></section>}
    </main>
  );
}
