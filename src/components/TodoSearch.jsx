import { useRef } from "react";

export function TodoSearch({ value, onChange, isSearching }) {
  const inputRef = useRef(null);

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus(); // Доп. задание: возврат фокуса
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      onChange("");
    }
  };

  return (
    <div className="todo-search">
      <div className="todo-search-field">
        <input
          ref={inputRef}
          type="search"
          className="todo-search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Поиск по задачам"
          placeholder="Поиск задач..."
        />
        {isSearching && (
          <span className="search-status" aria-live="polite">
            Поиск...
          </span>
        )}
      </div>
      {value !== "" && (
        <button type="button" className="btn-clear-search" onClick={handleClear}>
          Очистить
        </button>
      )}
    </div>
  );
}