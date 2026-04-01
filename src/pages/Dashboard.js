import React, { useEffect, useState, useCallback } from 'react';
import { getTasks, createTask, deleteTask } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  // Fetch tasks from backend
  const fetchTasks = useCallback(async () => {
    try {
      const res = await getTasks(token);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch tasks. Please login again.");
      localStorage.removeItem('token');
      navigate('/login');
    }
  }, [token, navigate]);

  // Load tasks on component mount
  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      fetchTasks();
    }
  }, [token, fetchTasks, navigate]);

  // Add new task
  const handleAdd = async () => {
    if (!title) return alert("Enter task title");
    try {
      await createTask({ title }, token);
      setTitle('');
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert("Failed to add task");
    }
  };

  // Delete a task
  const handleDelete = async (id) => {
    try {
      await deleteTask(id, token);
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert("Failed to delete task");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", textAlign: "center" }}>
      <h2>Dashboard</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
          style={{ padding: "5px", width: "70%", marginRight: "10px" }}
        />
        <button onClick={handleAdd} style={{ padding: "5px 10px" }}>Add</button>
      </div>

      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map(task => (
            <li
              key={task._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "5px"
              }}
            >
              <span>{task.title || "Untitled Task"}</span>
              <button onClick={() => handleDelete(task._id)} style={{ padding: "2px 8px", background: "red", color: "#fff", border: "none", borderRadius: "3px" }}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;