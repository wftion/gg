import React from "react";
export const formatDate = date => new Date(date).toLocaleString("ru-RU", {
  day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
});

export default function BlogList({ posts, onDelete }) {
  return (
    <section className="card" aria-labelledby="post-list-heading">
      <h2 id="post-list-heading">Публикации ({posts.length})</h2>
      {!posts.length ? <p className="empty" role="status">Публикаций пока нет. <a href="#/task3/new">Создать пост</a>.</p> :
        <ul className="post-list">
          {posts.map(post => (
            <li key={post.id} className="post">
              <article>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <h3><a href={"#/task3/posts/" + post.id}>{post.title}</a></h3>
                <p className="post-text">{post.text.length > 220 ? post.text.slice(0, 220) + "…" : post.text}</p>
                <div className="actions">
                  <a className="button" href={"#/task3/posts/" + post.id}>Читать полностью</a>
                  <button className="danger" type="button" aria-label={"Удалить: " + post.title}
                    onClick={() => onDelete(post.id)}>Удалить</button>
                </div>
              </article>
            </li>
          ))}
        </ul>}
    </section>
  );
}
