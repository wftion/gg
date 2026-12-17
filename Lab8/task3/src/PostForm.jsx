import React, { useState } from "react";

export default function PostForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!title.trim() || !text.trim()) {
      setError("Заполните название и текст поста."); return;
    }
    onAdd({ title: title.trim(), text: text.trim() });
    setTitle("");
    setText("");
    setError("");
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2>Новый пост</h2>
      <div className="field">
        <label htmlFor="post-title">Название</label>
        <input id="post-title" value={title} onChange={event => { setTitle(event.target.value); setError(""); }}
          placeholder="Название публикации" maxLength={150} required />
      </div>
      <div className="field">
        <label htmlFor="post-text">Текст</label>
        <textarea id="post-text" value={text} onChange={event => { setText(event.target.value); setError(""); }}
          placeholder="О чём хотите рассказать?" maxLength={10000} required />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="primary" type="submit">Опубликовать</button>
    </form>
  );
}
