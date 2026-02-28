import { useState } from "react";
import "./todo_list.css";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [draggedIndex, setDraggedIndex] = useState(null)

  const addTask = () => {
    if (input.trim() === "") return;

    setTasks([...tasks, { text: input, status: "Pending" }]);
    setInput("");
  };

  const clearAllTasks = () => {
    setTasks([]);
  };

  const handleDragStart = (index) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (index) => {
    const updatedTasks = [...tasks];
    const draggedItem = updatedTasks.splice(draggedIndex, 1)[0];
    updatedTasks.splice(index, 0, draggedItem);

    setTasks(updatedTasks);
    setDraggedIndex(null);
  };

  
  const toggleStatus = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index
        ? {
            ...task,
            status: task.status === "Pending" ? "Finished" : "Pending",
          }
        : task
    );

    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <div className="input-area">
        <input
          type="text"
          value={input}
          placeholder="Add a task..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTask}>+</button>

         <button onClick={clearAllTasks} className="clear-btn"> - </button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li
            key={index}
            className={task.status === "Finished" ? "done" : ""}
            draggable
  onDragStart={() => handleDragStart(index)}
  onDragOver={handleDragOver}
  onDrop={() => handleDrop(index)}
          >
            <span>
              {task.text}
              <small> ({task.status})</small>
            </span> 

            

            <div className="actions">
              <button
                className="status-btn"
                onClick={() => deleteTask(index)}
              >
                -
              </button>

              <button
                className="delete-btn"
                onClick={() => toggleStatus(index)}
              > 
                +
              </button>
            </div>

         
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;