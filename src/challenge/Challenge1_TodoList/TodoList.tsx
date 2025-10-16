// src/challenges/Challenge1_TodoList/TodoList.tsx

import React, { useState, type FC } from "react";
import type { Todo } from "./types/Todo";

const TodoList: FC = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "テスト", completed: true },
    { id: 2, text: "テスト1", completed: false },
    { id: 3, text: "テスト2", completed: true },
  ]);

  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const maxId = todos.reduce((max, todo) => Math.max(max, todo.id), 0);

    const newTodo = {
      id: maxId + 1,
      text: inputValue.trim(),
      completed: false,
    };

    const updateTodos = [...todos, newTodo];
    setTodos(updateTodos);
    setInputValue("");
  };

  const handleToggleTodo = (id: number) => {
    const updateTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updateTodos);
  };

  const handleDeleteTodo = (id: number) => {
    const updateTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updateTodos);
  };

  return (
    <div style={{ width: 400 }}>
      <form onSubmit={handleAddTodo}>
        <div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="例: 買い物に行く"
            style={{ padding: 10, marginRight: 10 }}
          />
          <button type="submit">TODOを追加</button>
        </div>
      </form>

      <h3>TODOリスト ({todos.filter((t) => !t.completed).length} 件未完了)</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              padding: "10px",
              borderBottom: "1px solid #eee",
              textDecoration: todo.completed ? "line-through" : "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleTodo(todo.id)}
              />{" "}
              {todo.text}
            </span>
            <button
              onClick={() => handleDeleteTodo(todo.id)}
              style={{ marginLeft: "10px" }}
            >
              削除
            </button>
          </li>
        ))}
        {todos.length === 0 && <p>TODOはありません。</p>}
      </ul>
    </div>
  );
};

export default TodoList;
