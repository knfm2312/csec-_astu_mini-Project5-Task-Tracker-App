import React, { useState, useContext } from "react";
import { TaskContext } from "../store/taskContext";

function TaskInput() {
  const [taskText, setTaskText] = useState("");
  const { addTask } = useContext(TaskContext);

  const handleAdd = () => {
    if (!taskText.trim()) return;
    addTask(taskText);
    setTaskText("");
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Enter task..."
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
}

export default TaskInput;
