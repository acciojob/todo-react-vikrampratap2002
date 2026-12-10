import React, { useState } from "react";
import Todo from "./Todo";
import "./../styles/App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = (event) => {
    event.preventDefault();

    const task = input.trim();
    if (!task) return;

    setTodos((currentTodos) => [
      ...currentTodos,
      { id: `${Date.now()}-${Math.random()}`, text: task },
    ]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  return (
    <main className="todo-app">
      <h1>To-Do List</h1>

      <form className="todo-form" onSubmit={addTodo}>
        <label className="sr-only" htmlFor="todo-input">
          Enter a task
        </label>
        <input
          id="todo-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder=""
        />
        <button type="submit">Add Todo</button>
      </form>

      <Todo todos={todos} onDelete={deleteTodo} />
    </main>
  );
}
