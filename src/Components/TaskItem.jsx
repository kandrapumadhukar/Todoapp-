function TaskItem({ taskName,addTask,deleteTask,completeTask}) {
  return (
    <li className="d-flex justify-content-between mb-2">
      <span>{taskName}</span>
      <div className="task-buttons  mr-5 w-60 d-flex justify-content-end ">
        <button className="btn btn-success btn-sm" onClick={()=>{completeTask(taskName)}}>Complete</button>
        <button className="btn btn-danger btn-sm" onClick={()=>{deleteTask(taskName)}}>Delete</button>
      </div>
    </li>
  )
}

export default TaskItem


