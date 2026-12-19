import { TodoItem } from "./TodoItem";

const EMPTY_MESSAGES = {
  all: "Задач пока нет. Добавьте первую!",
  active: "Нет активных задач.",
  completed: "Нет выполненных задач.",
};

export function TodoList({
  todos,
  filter,
  searchQuery,
  searchError,
}) {
  if (searchError) {
    return (
      <p className="empty-state error-state" role="alert">
        {searchError}
      </p>
    );
  }

  if (todos.length === 0) {
    if (searchQuery) {
      return (
        <p className="empty-state">По вашему запросу задачи не найдены</p>
      );
    }
    return <p className="empty-state">{EMPTY_MESSAGES[filter]}</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} searchQuery={searchQuery} />
      ))}
    </ul>
  );
}
