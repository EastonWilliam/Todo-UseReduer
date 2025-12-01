import React, { useState } from "react";

function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAdd = (e) => {
    if (e.key === "Enter" && text.trim() !== "") {
      setTodos((prevTodos) => [
        ...prevTodos,
        { id: crypto.randomUUID(), text: text.trim() }
      ]);
      setText("");
    }
  };

  const handleDelete = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <>
      <input
        type="text"
        value={text}
        placeholder="Add a new task..."
        autoFocus
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleAdd}
      />
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoApp;
