import { useTodos } from "../context/useTodos";

export function TodoFilters() {
  const { filter, setFilter, clearCompleted } = useTodos();

  return (
    <div className="filters">
      <div className="filter-buttons">
        <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>Все</button>
        <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>Активные</button>
        <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>Выполненные</button>
      </div>
      <button className="clear-btn" onClick={clearCompleted} title="Удалить все выполненные">
        Очистить выполненные
      </button>
    </div>
  );
}
