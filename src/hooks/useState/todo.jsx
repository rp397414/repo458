import React, { useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(), 
      text: input,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearTodos = () => {
    setTodos([]); 
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Todo List</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add todo"
      />
      <button onClick={addTodo}>Add</button>

      {todos.length > 0 && (
        <button
          onClick={clearTodos}
          style={{
            marginLeft: "10px",
            backgroundColor: "red",
            color: "white",
            border: "1px solid black",
            borderRadius: "5px",
            cursor: "pointer",
            padding: "5px 10px",
          }}
        >
          Clear All
        </button>
      )}

      {todos.length > 0 && (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.text}{" "}
              <button onClick={() => deleteTodo(todo.id)}
              style={{
                border:"1px solid black",
                padding:"3px",
                fontWeight:"bold",
                color:"white",
                backgroundColor:"blue",
                fontSize:"10px",
              }}
              >delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}




