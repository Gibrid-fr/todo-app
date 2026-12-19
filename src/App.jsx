import { useState, useEffect } from "react";
import { TodoForm } from "./components/TodoForm";
import { TodoFilters } from "./components/TodoFilters";
import { TodoSearch } from "./components/TodoSearch";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./context/useTodos";
import { useDebounce } from "./hooks/useDebounce";
import { searchTodos } from "./api/todosApi";
import "./App.css";

export default function App() {
  const { activeCount, todos, filteredTodos, filter } = useTodos();
  const [searchQuery, setSearchQuery] = useState("");
  const [result, setResult] = useState(null);

  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);
  const query = trimmedQuery === debouncedQuery ? trimmedQuery : "";

  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    const { signal } = controller;

    searchTodos(query, { signal, todos })
      .then((matched) => {
        if (signal.aborted) return;
        const ids = new Set(matched.map((todo) => todo.id));
        setResult({ query, todos, ids });
      })
      .catch((err) => {
        if (signal.aborted || err.name === "AbortError") return;
        setResult({ query, todos, error: err.message || "Не удалось выполнить поиск задач" });
      });

    return () => controller.abort();
  }, [query, todos]);

  // Ответ подходит только к тому запросу и списку задач, с которыми начался поиск.
  const current = result?.query === query && result.todos === todos ? result : null;
  const isSearching = Boolean(trimmedQuery) && !current;
  const visibleTodos = current?.ids
    ? filteredTodos.filter((todo) => current.ids.has(todo.id))
    : filteredTodos;

  return (
    <div className="app-container">
      <h1>Мой Todo-лист</h1>
      
      <TodoForm />
      
      <TodoSearch
        value={searchQuery}
        onChange={setSearchQuery}
        isSearching={isSearching}
      />

      <TodoFilters />
      
      <p className="active-counter">
        Осталось задач: <b>{activeCount}</b>
        {current?.ids && (
          <span className="search-counter">
            {" "} | Найдено: {visibleTodos.length} из {todos.length}
          </span>
        )}
      </p>

      {!isSearching && (
        <TodoList
          todos={visibleTodos}
          filter={filter}
          searchQuery={query}
          searchError={current?.error}
        />
      )}
    </div>
  );
}
