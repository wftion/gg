import { ADD_POST, DELETE_POST } from "../actions/posts";

const initialState = { feed: [], blog: [] };

export default function postsReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_POST: {
      const { section, post } = action.payload;
      if (section !== "feed" && section !== "blog") return state;
      return { ...state, [section]: [post, ...state[section]] };
    }
    case DELETE_POST: {
      const { section, id } = action.payload;
      if (section !== "feed" && section !== "blog") return state;
      return { ...state, [section]: state[section].filter(post => post.id !== id) };
    }
    default:
      return state;
  }
}

export const selectFeed = state => state.posts.feed;
export const selectBlog = state => state.posts.blog;
export const selectBlogPost = (state, id) => state.posts.blog.find(post => post.id === id);
