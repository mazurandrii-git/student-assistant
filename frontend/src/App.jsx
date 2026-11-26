import { useEffect, useState } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import { loadTasks, saveTasks } from "./storage/tasksFile";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks().then(setTasks);
  }, []);

  function handleToggle(id) {
    const updated = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );
    setTasks(updated);
    saveTasks(updated);
  }

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="app-container">
      <Header taskCount={tasks.length} />
      <p style={{ margin: "0 0 1rem", color: "#555555", fontSize: "0.95rem" }}>
        Виконано: {completedCount} з {tasks.length}
      </p>
      <TaskList tasks={tasks} onToggle={handleToggle} />
    </div>
  );
}

export default App;