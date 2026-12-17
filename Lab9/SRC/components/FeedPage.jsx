import React from "react";
import { useSelector, useDispatch } from "react-redux";
import PostForm from "./PostForm";
import PostList from "./PostList";
import { selectFeed } from "../reducers/posts";
import { addPost, deletePost } from "../actions/posts";

export default function FeedPage() {
  const posts = useSelector(selectFeed);
  const dispatch = useDispatch();
  return (
    <main className="shell narrow">
      <a href="#/" className="back">← Все задания</a>
      <h1>Лента постов</h1>
      <p className="subtitle">Создавайте публикации и управляйте своим списком.</p>
      <PostForm onAdd={data => dispatch(addPost("feed", data))} />
      <PostList posts={posts} onDelete={id => dispatch(deletePost("feed", id))} />
    </main>
  );
}
