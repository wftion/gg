import { combineReducers } from "redux";
import productsReducer from "./products";
import postsReducer from "./posts";

export default combineReducers({
  products: productsReducer,
  posts: postsReducer,
});
