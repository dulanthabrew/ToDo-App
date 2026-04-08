// src/App.jsx
import { useState, useEffect } from "react";
import { getTodos, createTodo } from "./api";
import TodoItem from "./components/TodoItem";
import styles from "./App.module.css";

const FILTERS = ["All", "Active", "Done"];

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load todos on mount
  useEffect(() => {
    getTodos()
      .then((data) => {
        if (Array.isArray(data)) {
          setTodos(data);
        } else {
          throw new Error("Invalid data format received from server");
        }
      })
      .catch((err) => {
        console.error("Failed to load todos:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  // Add a new todo
  async function handleAdd(e) {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      const newTodo = await createTodo(input.trim());
      setTodos((prev) => [newTodo, ...prev]);
      setInput("");
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  }

  // ... rest of the handlers (no changes needed)
  function handleUpdate(id, completed) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed } : t)),
    );
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  // Filter todos - with defensive check
  const filtered = Array.isArray(todos)
    ? todos.filter((t) => {
        if (filter === "Active") return !t.completed;
        if (filter === "Done") return t.completed;
        return true;
      })
    : [];

  const remaining = Array.isArray(todos)
    ? todos.filter((t) => !t.completed).length
    : 0;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>todos</h1>
          <span className={styles.badge}>{remaining} left</span>
        </header>

        {/* Input */}
        <form className={styles.form} onSubmit={handleAdd}>
          <input
            className={styles.input}
            type="text"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className={styles.addBtn} type="submit">
            Add
          </button>
        </form>

        {/* Filter tabs */}
        <div className={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.active : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* List & Error Display */}
        {loading ? (
          <p className={styles.empty}>Loading...</p>
        ) : error ? (
          <div className={styles.errorBox}>
            <p className={styles.errorText}>⚠️ {error}</p>
            <button
              onClick={() => window.location.reload()}
              className={styles.retryBtn}
            >
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <p className={styles.empty}>Nothing here!</p>
        ) : (
          <ul className={styles.list}>
            {filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
