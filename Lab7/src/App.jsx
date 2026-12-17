import React, { useState, useRef, useEffect } from "react";
import Form from "./components/Form.jsx";
import Todo from "./components/Todo.jsx";
import FilterButton from "./components/FilterButton.jsx";

const INITIAL_TASKS = [
  { id: "task-1", name: "Изучить компоненты React", completed: true },
  { id: "task-2", name: "Выполнить лабораторную работу", completed: false },
  { id: "task-3", name: "Загрузить проект на GitHub", completed: false },
];

const FILTERS = {
  all: { label: "Все", test: () => true },
  active: { label: "Активные", test: (task) => !task.completed },
  completed: { label: "Выполненные", test: (task) => task.completed },
};

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [filter, setFilter] = useState("all");
  const nextId = useRef(4);
  const headingRef = useRef(null);
  const shouldFocusHeading = useRef(false);

  useEffect(() => {
    if (shouldFocusHeading.current) {
      headingRef.current?.focus();
      shouldFocusHeading.current = false;
    }
  }, [tasks]);

  function addTask(name) {
    const task = { id: "task-" + nextId.current++, name, completed: false };
    setTasks((previous) => [...previous, task]);
    // Новая активная задача должна быть видна даже из фильтра выполненных.
    if (filter === "completed") setFilter("all");
  }

  function toggleTask(id) {
    // В отфильтрованном списке элемент исчезнет — возвращаем фокус к заголовку.
    if (filter !== "all") shouldFocusHeading.current = true;
    setTasks((previous) => previous.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function editTask(id, name) {
    setTasks((previous) => previous.map((task) =>
      task.id === id ? { ...task, name } : task));
  }

  function deleteTask(id) {
    shouldFocusHeading.current = true;
    setTasks((previous) => previous.filter((task) => task.id !== id));
  }

  const visibleTasks = tasks.filter(FILTERS[filter].test);
  const done = tasks.filter((task) => task.completed).length;

  return (
    <main className="app">
      <header className="app-header">
        <h1>ToDo List</h1>
        <p>Планируйте дела и отмечайте выполненные задачи.</p>
      </header>
      <Form addTask={addTask} />
      <div className="filters" role="group" aria-label="Фильтр задач">
        {Object.entries(FILTERS).map(([key, item]) =>
          <FilterButton key={key} label={item.label} isPressed={filter === key}
            onSelect={() => setFilter(key)} />)}
      </div>
      <div className="list-heading">
        <h2 id="list-title" ref={headingRef} tabIndex={-1}>Задачи: {visibleTasks.length}</h2>
        <p role="status">Выполнено {done} из {tasks.length}</p>
      </div>
      {visibleTasks.length ? (
        <ul className="task-list" aria-labelledby="list-title">
          {visibleTasks.map((task) =>
            <Todo key={task.id} task={task} toggleTask={toggleTask}
              editTask={editTask} deleteTask={deleteTask} />)}
        </ul>
      ) : <p className="empty" role="status">В этом списке пока нет задач.</p>}
    </main>
  );
}
