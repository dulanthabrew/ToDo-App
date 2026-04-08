// src/components/TodoItem.jsx
import { toggleTodo, deleteTodo } from "../api";
import styles from "./TodoItem.module.css";

export default function TodoItem({ todo, onUpdate, onDelete }) {

  async function handleToggle() {
    await toggleTodo(todo.id, !todo.completed);
    onUpdate(todo.id, !todo.completed);
  }

  async function handleDelete() {
    await deleteTodo(todo.id);
    onDelete(todo.id);
  }

  return (
    <li className={`${styles.item} ${todo.completed ? styles.done : ""}`}>
      <button
        className={`${styles.check} ${todo.completed ? styles.checked : ""}`}
        onClick={handleToggle}
        aria-label="Toggle complete"
      >
        {todo.completed && "✓"}
      </button>

      <span className={styles.title}>{todo.title}</span>

      <button className={styles.del} onClick={handleDelete} aria-label="Delete">
        ✕
      </button>
    </li>
  );
}
