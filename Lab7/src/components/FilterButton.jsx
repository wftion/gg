import React from "react";

export default function FilterButton({ label, isPressed, onSelect }) {
  return (
    <button className="filter" type="button" aria-pressed={isPressed}
      onClick={onSelect}>{label}</button>
  );
}
