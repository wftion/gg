import React from "react";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";
import usePosts from "./usePosts.js";

export default function AppComponent() {
  const { posts, addPost, deletePost } = usePosts("lab8-task2-posts");

  return (
    <main className="shell narrow">
      <a href="../index.html" className="back">← Все задания</a>
      <h1>Лента постов</h1>
      <p className="subtitle">Создавайте публикации и управляйте своим списком.</p>
      <PostForm onAdd={addPost} />
      <PostList posts={posts} onDelete={deletePost} />
    </main>
  );
}
