import React, { useState, useRef } from "react";

export default function Form({ addTask }) {
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) return;
    addTask(name.trim());
    setName("");
    inputRef.current.focus();
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label htmlFor="new-task">Что нужно сделать?</label>
      <div className="add-row">
        <input ref={inputRef} id="new-task" type="text"
          placeholder="Например, прочитать главу" autoComplete="off"
          value={name} onChange={(event) => setName(event.target.value)} required />
        <button className="primary" type="submit" disabled={!name.trim()}>Добавить</button>
      </div>
    </form>
  );
}
