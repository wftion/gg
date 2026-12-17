import React, { useEffect, useState } from "react";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";
import PostDetails from "./PostDetails.jsx";
import usePosts from "./usePosts.js";

function getRoute() {
  return window.location.hash.slice(1) || "/posts";
}

export default function AppComponent() {
  const { posts, addPost, deletePost } = usePosts("lab8-task3-posts");
  const [route, setRoute] = useState(getRoute);

  // Hash-маршруты работают из статических файлов и на GitHub Pages:
  // разные страницы не требуют перенаправлений на сервере.
  useEffect(() => {
    const handleRoute = () => setRoute(getRoute());
    window.addEventListener("hashchange", handleRoute);
    return () => window.removeEventListener("hashchange", handleRoute);
  }, []);

  function publish(data) {
    addPost(data);
    window.location.hash = "/posts";
  }

  function removeFromDetails(id) {
    deletePost(id);
    window.location.hash = "/posts";
  }

  let page;
  if (route === "/new") {
    page = <PostForm onAdd={publish} />;
  } else if (route === "/posts") {
    page = <PostList posts={posts} onDelete={deletePost} />;
  } else if (route.startsWith("/posts/")) {
    const id = route.slice("/posts/".length);
    page = <PostDetails post={posts.find(post => post.id === id)} onDelete={removeFromDetails} />;
  } else {
    page = <section className="card"><h2>Страница не найдена</h2>
      <a href="#/posts">Вернуться к публикациям</a></section>;
  }

  return (
    <main className="shell narrow">
      <a href="../index.html" className="back">← Все задания</a>
      <h1>Блог с навигацией</h1>
      <nav className="post-nav" aria-label="Страницы блога">
        <a className="button" href="#/posts" aria-current={route === "/posts" ? "page" : undefined}>Список постов</a>
        <a className="button" href="#/new" aria-current={route === "/new" ? "page" : undefined}>Добавить пост</a>
      </nav>
      {page}
    </main>
  );
}
