import React, { useRef, useState } from "react";
import ProductForm from "./ProductForm.jsx";
import ProductTable from "./ProductTable.jsx";

export default function AppComponent() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const nextId = useRef(1);

  function saveProduct(data) {
    if (editing) {
      setProducts(previous => previous.map(product =>
        product.id === editing.id ? { ...product, ...data } : product));
      setEditing(null);
    } else {
      const product = { id: nextId.current++, ...data };
      setProducts(previous => [...previous, product]);
    }
  }

  function removeProduct(id) {
    setProducts(previous => previous.filter(product => product.id !== id));
    if (editing?.id === id) setEditing(null);
  }

  return (
    <main className="shell">
      <a href="../index.html" className="back">← Все задания</a>
      <h1>Калькулятор продуктов</h1>
      <p className="subtitle">Добавляйте покупки и рассчитывайте общую стоимость.</p>
      <ProductForm editing={editing} onSave={saveProduct} onCancel={() => setEditing(null)} />
      <ProductTable products={products} editId={editing?.id} onEdit={setEditing} onRemove={removeProduct} />
    </main>
  );
}
