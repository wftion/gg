import React, { useEffect, useRef, useState } from "react";
const empty = { name: "", price: "", quantity: "" };

export default function ProductForm({ editing, onSave, onCancel }) {
  const [values, setValues] = useState(empty);
  const [error, setError] = useState("");
  const nameInput = useRef(null);

  useEffect(() => {
    setValues(editing ? {
      name: editing.name, price: String(editing.priceCents / 100),
      quantity: String(editing.quantity),
    } : empty);
    setError("");
    if (editing) nameInput.current?.focus();
  }, [editing]);

  function change(event) {
    setValues(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setError("");
  }

  function submit(event) {
    event.preventDefault();
    const name = values.name.trim();
    const price = Number(values.price);
    const quantity = Number(values.quantity);
    if (!name || name.length > 100) {
      setError("Введите название товара (до 100 символов)."); return;
    }
    if (!values.price.trim() || !Number.isFinite(price) || price <= 0 ||
        price > 1000000 || Math.abs(price * 100 - Math.round(price * 100)) > 1e-6) {
      setError("Цена должна быть от 0,01 до 1 000 000 ₽, не более двух знаков после запятой."); return;
    }
    if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 1000000) {
      setError("Количество должно быть целым числом от 1 до 1 000 000."); return;
    }
    onSave({ name, priceCents: Math.round(price * 100), quantity });
    setValues(empty);
    nameInput.current?.focus();
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2>{editing ? "Редактирование продукта" : "Добавить продукт"}</h2>
      <div className="product-fields">
        <div className="field">
          <label htmlFor="name">Название</label>
          <input ref={nameInput} id="name" name="name" value={values.name} onChange={change}
            maxLength={100} placeholder="Например, молоко" required />
        </div>
        <div className="field">
          <label htmlFor="price">Цена за единицу, ₽</label>
          <input id="price" name="price" type="number" step="0.01" min="0.01"
            max="1000000" value={values.price} onChange={change} placeholder="0.00" required />
        </div>
        <div className="field">
          <label htmlFor="quantity">Количество, шт.</label>
          <input id="quantity" name="quantity" type="number" min="1" step="1"
            max="1000000" value={values.quantity} onChange={change} placeholder="1" required />
        </div>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="primary" type="submit">{editing ? "Сохранить" : "Добавить"}</button>
        {editing && <button type="button" onClick={onCancel}>Отмена</button>}
      </div>
    </form>
  );
}
