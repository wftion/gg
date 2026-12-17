import { useState, useEffect } from "react";

export default function usePosts(storageKey) {
  const [posts, setPosts] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch { return []; }
  });

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(posts)); }
    catch { /* Приложение продолжает работать, если хранилище недоступно. */ }
  }, [posts, storageKey]);

  function addPost(data) {
    const post = {
      id: globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2),
      ...data,
      date: new Date().toISOString(),
    };
    setPosts(previous => [post, ...previous]);
    return post;
  }

  function deletePost(id) {
    setPosts(previous => previous.filter(post => post.id !== id));
  }

  return { posts, addPost, deletePost };
}
