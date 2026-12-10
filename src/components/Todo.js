import React from "react";

export default function Todo({ todos, onDelete }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li className="todo-item" key={todo.id}>
          <span className="todo-text">{todo.text}</span>
          <button
            className="delete-button"
            type="button"
            onClick={() => onDelete(todo.id)}
            aria-label={`Delete ${todo.text}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
