import React, { useEffect, useState } from "react";
import "../style/TaskList.css";
import { MdDelete } from "react-icons/md";
import { FaPencilAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const TaskList = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    let result = await fetch("http://localhost:5000/api/v1/todos");
    result = await result.json();
    if (result.success) {
      setTodos(result.data);
    }
  };

  const deleteTodo = async(id) => {
    console.log(id);
    let result = await fetch(`http://localhost:5000/api/v1/todos/${id}`,{
      method:"DELETE"
    });

    result = await result.json();
    if(result.success){
      console.log("deleted");
      getListData();
    }
  }

  return (
    <div>
      <h1>Todo List</h1>
      <ul className="todo-list">
        <li className="list-header">S.no</li>
        <li className="list-header">Title</li>
        <li className="list-header">Description</li>
        <li className="list-header">Action</li>
      
        {todos.map((item, index) => (
          <React.Fragment key={item._id}>
            <li className="list-item">{index + 1}</li>
            <li className="list-item">{item.title}</li>
            <li className="list-item">{item.description}</li>
            <li className="list-item action-buttons">
                <button className="btn-delete" onClick={()=>deleteTodo(item._id)}><MdDelete /></button>
                <Link className="btn-update" to={"update/"+item._id}><FaPencilAlt /></Link>
            </li>
            
          </React.Fragment>
        ))}
        
      </ul>
    </div>
  );
};

export default TaskList;
