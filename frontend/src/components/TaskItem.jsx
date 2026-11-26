function TaskItem({ task, onToggle }) {
  const cls = `task-card priority-${task.priority}`;

  return (
    <li className={cls + (task.completed ? " completed" : "")}>
      <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <span className="task-priority">{task.priority}</span>
    </li>
  );
}

export default TaskItem;