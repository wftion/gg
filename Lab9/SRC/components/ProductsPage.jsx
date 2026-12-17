import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";
import { selectProducts, selectTotal } from "../reducers/products";
import { addProduct, updateProduct, deleteProduct } from "../actions/products";

export default function ProductsPage() {
  const products = useSelector(selectProducts);
  const total = useSelector(selectTotal);
  const dispatch = useDispatch();
  // Только состояние интерфейса (какая строка редактируется) локальное.
  const [editId, setEditId] = useState(null);
  const editing = products.find(product => product.id === editId) || null;

  function saveProduct(data) {
    if (editing) {
      dispatch(updateProduct(editId, data));
      setEditId(null);
    } else {
      dispatch(addProduct(data));
    }
  }

  function removeProduct(id) {
    dispatch(deleteProduct(id));
    if (editId === id) setEditId(null);
  }

  return (
    <main className="shell">
      <a href="#/" className="back">← Все задания</a>
      <h1>Калькулятор продуктов</h1>
      <p className="subtitle">Добавляйте покупки и рассчитывайте общую стоимость.</p>
      <ProductForm editing={editing} onSave={saveProduct} onCancel={() => setEditId(null)} />
      <ProductTable products={products} total={total} editId={editId}
        onEdit={product => setEditId(product.id)} onRemove={removeProduct} />
    </main>
  );
}
