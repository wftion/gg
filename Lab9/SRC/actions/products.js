export const ADD_PRODUCT = "products/add";
export const UPDATE_PRODUCT = "products/update";
export const DELETE_PRODUCT = "products/delete";

export function addProduct(product) {
  return { type: ADD_PRODUCT, payload: product };
}

export function updateProduct(id, data) {
  return { type: UPDATE_PRODUCT, payload: { id, ...data } };
}

export function deleteProduct(id) {
  return { type: DELETE_PRODUCT, payload: id };
}
