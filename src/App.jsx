import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) {
      setTodos(saved);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const toggleComplete = (index) => {
    const updated = todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updated);
  };

  const editTask = (index) => {
    const newText = prompt("Edit your task:", todos[index].text);
    if (!newText) return;

    const updated = todos.map((todo, i) =>
      i === index ? { ...todo, text: newText } : todo
    );
    setTodos(updated);
  };

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="container">

      <h1 style={{ color: "#8b0000", background: "#010605" }}>Todo App</h1>

      <h3>Total : {todos.length} </h3>
      <h3>Completed : {completedCount}</h3>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "done" : ""}>

            <div style={{display:"flex",alignItems:"center",gap:"10px"}}>

              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(index)}
              />

              <span>{todo.text}</span>

            </div>

            <div className="btns">
              <button onClick={() => editTask(index)}>Edit</button>
              <button className="delete-btn" onClick={() => deleteTask(index)}>
                Delete
              </button>
            </div>

          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;