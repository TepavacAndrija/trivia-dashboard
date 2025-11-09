import React from "react";
import type { Category } from "../services/triviaService";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategoryId: number;
  onCategoryChange: (categoryId: number) => void;
  disabled?: boolean;
}

const ALL_OPTION = { id: -1, name: "All categories" };

export function CategoryFilter({
  categories,
  selectedCategoryId,
  onCategoryChange,
  disabled = false,
}: CategoryFilterProps) {
  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const id = Number(e.target.value);
    onCategoryChange(Number.isNaN(id) ? ALL_OPTION.id : id);
  }

  return (
    <label>
      Category:
      <select
        value={selectedCategoryId}
        onChange={handleChange}
        style={{ marginLeft: 8, padding: "6px 8px" }}
        disabled={disabled}
      >
        <option value={ALL_OPTION.id}>{ALL_OPTION.name}</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </label>
  );
}