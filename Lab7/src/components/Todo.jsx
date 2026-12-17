import React, { useState, useEffect, useRef } from "react";

export default function Todo({ task, toggleTask, editTask, deleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(task.name);
  const editInput = useRef(null);
  const editButton = useRef(null);
  const wasEditing = useRef(false);

  // Перенос фокуса при открытии и закрытии формы редактирования.
  useEffect(() => {
    if (isEditing) {
      editInput.current?.focus();
      editInput.current?.select();
    } else if (wasEditing.current) {
      editButton.current?.focus();
    }
    wasEditing.current = isEditing;
  }, [isEditing]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!newName.trim()) return;
    editTask(task.id, newName.trim());
    setIsEditing(false);
  }

  function cancelEdit() {
    setNewName(task.name);
    setIsEditing(false);
  }

  const editingTemplate = (
    <form className="edit-form" onSubmit={handleSubmit}
      onKeyDown={(event) => { if (event.key === "Escape") cancelEdit(); }}>
      <label htmlFor={task.id + "-edit"}>Новое название задачи</label>
      <input id={task.id + "-edit"} ref={editInput}
        value={newName} onChange={(event) => setNewName(event.target.value)} required />
      <div className="actions">
        <button type="button" onClick={cancelEdit}>Отмена</button>
        <button className="primary" type="submit" disabled={!newName.trim()}>Сохранить</button>
      </div>
    </form>
  );

  const viewTemplate = (
    <>
      <div className="task-name">
        <input id={task.id} type="checkbox" checked={task.completed}
          onChange={() => toggleTask(task.id)} />
        <label htmlFor={task.id} className={task.completed ? "completed" : ""}>{task.name}</label>
      </div>
      <div className="actions">
        <button type="button" ref={editButton} aria-label={"Изменить: " + task.name}
          onClick={() => { setNewName(task.name); setIsEditing(true); }}>Изменить</button>
        <button type="button" className="danger" aria-label={"Удалить: " + task.name}
          onClick={() => deleteTask(task.id)}>Удалить</button>
      </div>
    </>
  );

  return <li className="task">{isEditing ? editingTemplate : viewTemplate}</li>;
}
