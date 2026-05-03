import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");

  // 🔹 Fetch tasks
  const getTasks = () => {
    let url = "http://localhost:5000/tasks";

    if (filter !== "all") {
      url += `?status=${filter}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error(err));
  };

  // 🔹 Load tasks when filter changes
  useEffect(() => {
    getTasks();
  }, [filter]);

  // 🔹 Add task
  const addTask = () => {
    if (!title.trim()) return;

    fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title })
    })
      .then(res => res.json())
      .then(newTask => {
        setTasks(prev => [...prev, newTask]);
        setTitle("");
      });
  };

  // 🔹 Delete task
  const deleteTask = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE"
    }).then(() => {
      setTasks(prev => prev.filter(task => task.id !== id));
    });
  };

  // 🔹 Complete task
  const completeTask = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PUT"
    }).then(() => getTasks());
  };

 return (
  <div className="container">
    <h1>Task Manager</h1>

    <div className="input-group">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button className="add-btn" onClick={addTask}>
        Add
      </button>
    </div>

    <div className="filter-group">
      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        All
      </button>

      <button
        className={filter === "pending" ? "active" : ""}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>

      <button
        className={filter === "completed" ? "active" : ""}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
    </div>

    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          <span className={task.status}>
            {task.title}
          </span>

          <div>
            {task.status === "pending" && (
              <button
                className="complete-btn"
                onClick={() => completeTask(task.id)}
              >
                Complete
              </button>
            )}

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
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