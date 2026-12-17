import React, { useEffect, useState } from "react";
import ProductsPage from "./components/ProductsPage";
import FeedPage from "./components/FeedPage";
import BlogPage from "./components/BlogPage";

function readRoute() {
  return window.location.hash.slice(1) || "/";
}

function Home() {
  const items = [
    { href: "#/task1", title: "Калькулятор продуктов", description: "Покупки, количество и общая стоимость." },
    { href: "#/task2", title: "Лента постов", description: "Добавление и удаление публикаций на одной странице." },
    { href: "#/task3/posts", title: "Блог с навигацией", description: "Список, создание и просмотр отдельных публикаций." },
  ];
  return (
    <main className="shell home">
      <h1>Лабораторная работа №9</h1>
      <p className="subtitle">React и Redux</p>
      <div className="home-grid">
        {items.map((item, index) => (
          <a className="home-card" key={item.href} href={item.href}>
            <span className="eyebrow">Задание {index + 1}</span>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <span className="link-text">Открыть →</span>
          </a>
        ))}
      </div>
    </main>
  );
}

export default function AppComponent() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (route === "/") return <Home />;
  if (route === "/task1") return <ProductsPage />;
  if (route === "/task2") return <FeedPage />;
  if (route === "/task3" || route.startsWith("/task3/")) return <BlogPage route={route} />;
  return <main className="shell"><h1>Страница не найдена</h1><a href="#/">Все задания</a></main>;
}
