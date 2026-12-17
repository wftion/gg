import React from "react";
const currency = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB" });
export const formatMoney = cents => currency.format(cents / 100);

export default function ProductTable({ products, editId, onEdit, onRemove }) {
  return (
    <div className="card">
      <h2>Список покупок</h2>
      <div className="table-wrap">
        <table aria-label="Список покупок">
          <thead><tr>
            <th>Название</th><th className="number">Цена за шт.</th>
            <th className="number">Количество</th><th className="number">Стоимость</th>
            <th>Действия</th>
          </tr></thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className={editId === product.id ? "is-editing" : ""}
                onDoubleClick={() => onEdit(product)}>
                <td>{product.name}</td>
                <td className="number">{formatMoney(product.priceCents)}</td>
                <td className="number">{product.quantity}</td>
                <td className="number">{formatMoney(product.priceCents * product.quantity)}</td>
                <td><div className="actions" onDoubleClick={event => event.stopPropagation()}>
                  <button type="button" aria-label={"Изменить: " + product.name}
                    onClick={() => onEdit(product)}>Изменить</button>
                  <button className="danger" type="button" aria-label={"Удалить: " + product.name}
                    onClick={() => onRemove(product.id)}>Удалить</button>
                </div></td>
              </tr>
            ))}
            {!products.length && <tr><td className="empty" colSpan="5">Список пока пуст. Добавьте первый продукт.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="subtitle">Для редактирования можно дважды щёлкнуть по строке таблицы.</p>
      <div className="total" role="status">
        <span>Итого</span>
        <strong id="total">{formatMoney(products.reduce((sum, product) =>
          sum + product.priceCents * product.quantity, 0))}</strong>
      </div>
    </div>
  );
}
