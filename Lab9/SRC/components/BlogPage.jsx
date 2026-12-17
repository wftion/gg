import React from "react";
import { useSelector, useDispatch } from "react-redux";
import PostForm from "./PostForm";
import BlogList from "./BlogList";
import PostDetails from "./PostDetails";
import { selectBlog, selectBlogPost } from "../reducers/posts";
import { addPost, deletePost } from "../actions/posts";

const LIST = "/task3/posts";
const NEW = "/task3/new";

export default function BlogPage({ route }) {
  const posts = useSelector(selectBlog);
  const id = route.startsWith(LIST + "/") ? route.slice(LIST.length + 1) : null;
  const post = useSelector(state => selectBlogPost(state, id));
  const dispatch = useDispatch();

  function publish(data) {
    dispatch(addPost("blog", data));
    window.location.hash = LIST;
  }

  function removeFromDetails(id) {
    dispatch(deletePost("blog", id));
    window.location.hash = LIST;
  }

  let page;
  if (route === NEW) {
    page = <PostForm onAdd={publish} />;
  } else if (route === LIST || route === "/task3") {
    page = <BlogList posts={posts} onDelete={id => dispatch(deletePost("blog", id))} />;
  } else if (id) {
    page = <PostDetails post={post} onDelete={removeFromDetails} />;
  } else {
    page = <section className="card"><h2>Страница не найдена</h2>
      <a href={"#" + LIST}>Вернуться к публикациям</a></section>;
  }

  return (
    <main className="shell narrow">
      <a href="#/" className="back">← Все задания</a>
      <h1>Блог с навигацией</h1>
      <nav className="post-nav" aria-label="Страницы блога">
        <a className="button" href={"#" + LIST} aria-current={route === LIST || route === "/task3" ? "page" : undefined}>Список постов</a>
        <a className="button" href={"#" + NEW} aria-current={route === NEW ? "page" : undefined}>Добавить пост</a>
      </nav>
      {page}
    </main>
  );
}
