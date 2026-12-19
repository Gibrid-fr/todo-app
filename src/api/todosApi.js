export const STORAGE_KEY = "todos";
const MOCK_DELAY_MS = 250;

export function readStoredTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const seen = new Set();
    return parsed.filter((todo) => {
      if (typeof todo?.text !== "string" || !todo.text.trim()) return false;
      if (typeof todo.completed !== "boolean") return false;
      if (typeof todo.id !== "string" && typeof todo.id !== "number") return false;
      const key = String(todo.id);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  } catch {
    return [];
  }
}

function createAbortError() {
  return new DOMException("Поиск отменён", "AbortError");
}

export function searchTodos(query, { signal, todos = readStoredTodos() } = {}) {
  const normalized = query.trim().toLowerCase();

  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(createAbortError());
      return;
    }

    const onAbort = () => {
      clearTimeout(timerId);
      reject(createAbortError());
    };

    const timerId = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      const matched = normalized
        ? todos.filter((todo) => todo.text.toLowerCase().includes(normalized))
        : todos;
      resolve(matched);
    }, MOCK_DELAY_MS);

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}
