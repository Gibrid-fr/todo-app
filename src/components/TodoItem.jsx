import { useState } from "react";
import { useTodos } from "../context/useTodos";
import { validateTodoTitle } from "../utils/todoValidation";

export function TodoItem({ todo, searchQuery }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editError, setEditError] = useState("");

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
    setEditError("");
  };

  const handleSave = () => {
    const error = validateTodoTitle(editText);
    if (error) {
      setEditError(error);
      return;
    }
    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  // Подсветка совпадений
  const renderTextWithHighlight = () => {
    if (!searchQuery) return todo.text;
    const lowerText = todo.text.toLowerCase();
    const lowerQuery = searchQuery.toLowerCase();
    const index = lowerText.indexOf(lowerQuery);
    if (index === -1) return todo.text;

    const before = todo.text.slice(0, index);
    const match = todo.text.slice(index, index + searchQuery.length);
    const after = todo.text.slice(index + searchQuery.length);

    return (
      <>
        {before}
        <mark className="search-highlight">{match}</mark>
        {after}
      </>
    );
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        aria-label={`Выполнено: ${todo.text}`}
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      {isEditing ? (
        <div className="todo-edit-wrapper">
          <input
            type="text"
            value={editText}
            aria-label="Изменить задачу"
            aria-invalid={Boolean(editError)}
            onChange={(e) => {
              setEditText(e.target.value);
              if (editError) setEditError(validateTodoTitle(e.target.value));
            }}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") setIsEditing(false);
            }}
            autoFocus
            className={`edit-input ${editError ? "is-invalid" : ""}`}
          />
          {editError && <span className="edit-error" role="alert">{editError}</span>}
        </div>
      ) : (
        <span className="todo-text" onDoubleClick={handleDoubleClick}>
          {renderTextWithHighlight()}
        </span>
      )}

      <button className="delete-btn" aria-label={`Удалить: ${todo.text}`} onClick={() => deleteTodo(todo.id)}>
        ✕
      </button>
    </li>
  );
}
