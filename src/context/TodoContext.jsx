import { useState, useEffect } from "react";
import { readStoredTodos, STORAGE_KEY } from "../api/todosApi";
import { TodoContext } from "./useTodos";

export function TodoProvider({ children }) {
  // Ленивая инициализация из localStorage
  const [todos, setTodos] = useState(readStoredTodos);

  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'

  // Сохранение в localStorage при изменении
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Когда хранилище недоступно, задачи остаются в памяти вкладки.
    }
  }, [todos]);

  // Операции с задачами
  const addTodo = (text) => {
    const todo = { id: Date.now(), text, completed: false };
    setTodos((prev) => [...prev, todo]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id, newText) => {
    if (!newText.trim()) return;
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t)));
  };

  // Доп. задание 3: Очистка выполненных
  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  // Фильтрация на лету
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  // Доп. задание 2: Счётчик активных задач
  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <TodoContext.Provider
      value={{
        todos,
        filteredTodos,
        filter,
        setFilter,
        addTodo,
        toggleTodo,
        deleteTodo,
        editTodo,
        clearCompleted,
        activeCount,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
