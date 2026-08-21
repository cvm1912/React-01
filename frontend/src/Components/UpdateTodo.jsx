import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../style/AddTodo.css";

const UpdateTodo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [taskData, setTaskData] = useState({ title: "", description: "" });

  useEffect(() => {
    const fetchTodo = async () => {
      let result = await fetch(`http://localhost:5000/api/v1/todos/${id}`);
      result = await result.json();
      if (result.success) {
        setTaskData({ title: result.data.title, description: result.data.description });
      }
    };
    fetchTodo();
  }, [id]);

  const handleUpdateTask = async () => {
    let result = await fetch(`http://localhost:5000/api/v1/todos/${id}`, {
      method: "PUT",
      body: JSON.stringify(taskData),
      headers: { "Content-Type": "application/json" },
    });

    result = await result.json();
    if (result.success) {
      console.log("Task updated successfully");
      navigate("/");
    }
  };

  return (
    <div className="container">
      <h1>Update Todo</h1>
      <label>Title</label>
      <input
        type="text"
        placeholder="title"
        name="title"
        value={taskData.title}
        onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
      />

      <label>Description</label>
      <textarea
        placeholder="description"
        name="description"
        value={taskData.description}
        onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
      />

      <button type="button" onClick={handleUpdateTask}>Update Todo</button>
    </div>
  );
};

export default UpdateTodo;
