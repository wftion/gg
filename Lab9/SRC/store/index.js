import { legacy_createStore as createStore } from "redux";
import rootReducer from "../reducers";

const STORAGE_KEY = "lab9-redux-posts";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.feed) && Array.isArray(saved.blog)) {
      return { posts: saved };
    }
  } catch { /* Хранилище может быть недоступно при открытии локального файла. */ }
  return undefined;
}

const store = createStore(rootReducer, loadState());

let previousPosts = store.getState().posts;
store.subscribe(() => {
  const posts = store.getState().posts;
  if (posts !== previousPosts) {
    previousPosts = posts;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); }
    catch { /* При недоступном хранилище публикации остаются в Redux до перезагрузки. */ }
  }
});

export default store;
