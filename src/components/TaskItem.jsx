function TaskItem({ task, index, deleteTask }) {
  return (
    <div className="task">
      <p>{task}</p>

      <button onClick={() => deleteTask(index)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;