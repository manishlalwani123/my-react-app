import React, { useState } from "react";
import "./style.css";

const Todo = () => {
  const [todos, setTodos] = useState<{ id: number; name: string }[]>([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo = {
      id: todos.length + 1,
      name: input
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  return (
    <div className="todo">
      <h2>Todo List</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task..."
      />
      <button onClick={addTodo}>Add</button>

      <ol>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.id}. {todo.name}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Todo;
