import { ADD_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT } from "../actions/products";

const initialState = { items: [], nextId: 1 };

export default function productsReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PRODUCT:
      return {
        items: [...state.items, { ...action.payload, id: state.nextId }],
        nextId: state.nextId + 1,
      };
    case UPDATE_PRODUCT:
      return {
        ...state,
        items: state.items.map(product =>
          product.id === action.payload.id ? { ...product, ...action.payload } : product),
      };
    case DELETE_PRODUCT:
      return {
        ...state,
        items: state.items.filter(product => product.id !== action.payload),
      };
    default:
      return state;
  }
}

// Селекторы: итог — производное значение, а не дублированное состояние.
export const selectProducts = state => state.products.items;
export const selectTotal = state => state.products.items.reduce(
  (sum, product) => sum + product.priceCents * product.quantity, 0
);
