import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/AddTodo.css";

const AddTodo = () => {
  const navigate = useNavigate();
  const [taskData, setTaskData] = useState({ title: "", description: "" });

  const handleAddTask = async () => {
    let result = await fetch("http://localhost:5000/api/v1/todos/add", {
      method: "POST",
      body: JSON.stringify(taskData),
      headers: { "Content-Type": "application/json" },
    });

    result = await result.json();
    if (result.success) {
      setTaskData({ title: "", description: "" });
      navigate("/");
    }
  };

  return (
    <div className="container">
      <h1>Add New Todo</h1>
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

      <button type="button" onClick={handleAddTask}>Add Todo</button>
    </div>
  );
};

export default AddTodo;
