import { createContext, useContext } from "react";

export const TodoContext = createContext(null);

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodos must be used within TodoProvider");
  return context;
}
