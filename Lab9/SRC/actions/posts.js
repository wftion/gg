export const ADD_POST = "posts/add";
export const DELETE_POST = "posts/delete";

export function addPost(section, data) {
  const post = {
    ...data,
    id: globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2),
    date: new Date().toISOString(),
  };
  return { type: ADD_POST, payload: { section, post } };
}

export function deletePost(section, id) {
  return { type: DELETE_POST, payload: { section, id } };
}
