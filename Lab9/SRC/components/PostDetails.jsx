import React from "react";
import { formatDate } from "./PostList.jsx";

export default function PostDetails({ post, onDelete }) {
  if (!post) {
    return <section className="card"><h2>Пост не найден</h2>
      <a href="#/task3/posts">Вернуться к списку</a></section>;
  }
  return (
    <article className="card">
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <h2>{post.title}</h2>
      <p className="post-text">{post.text}</p>
      <div className="actions post-footer">
        <a className="button" href="#/task3/posts">К списку публикаций</a>
        <button className="danger" type="button" onClick={() => onDelete(post.id)}>Удалить пост</button>
      </div>
    </article>
  );
}
