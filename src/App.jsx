import { useState } from 'react'
import './App.css'
import TaskItem from './Components/TaskItem'

function App() {
  const [newTask, setNewTask] = useState("")   
  const [myTask, setMyTask] = useState([ "Writting book","Reading book","Singing a song","Playing games","Writting exam"])
  const[completedTasks,setCompletedTasks]=useState([])
  function handleInput(e) {
    setNewTask(e.target.value)
  }

  function addTask() {
    setMyTask(prev => [...prev, newTask])
    setNewTask("")          
  }
  
    function deleteTask(taskName) {
    const afterDeleteTasks = myTask.filter(task => task !== taskName)
    setMyTask(afterDeleteTasks)
  }
  function completeTask(taskName) {
    setMyTask(prev => prev.filter(task => task !== taskName))
    setCompletedTasks(prev => [...prev, taskName])
  }

  return (
    <div className="main-body">
      <div className="maindiv-body">
        <h5 className="text-center mb-3">My To-Do App</h5>

        <div className="mb-4 w-100">
          <input
            type="text"
            className="form-control"
            placeholder="Todo task"
            value={newTask}        
            onChange={handleInput}
          />

          <button
            className="btn btn-primary btn-sm"
            id="add-btn"
            onClick={addTask}
          >
            +
          </button>
        </div>
       
        <h6>To be completed</h6>
        <ul className="task-list">
          {myTask.map((task, index) => (
            <TaskItem
              key={index}
              taskName={task}
              deleteTask={deleteTask}
              completeTask={completeTask}
            />
          ))}
        </ul>
        <hr></hr>
        <br></br>
       <h6>Completed Tasks</h6>
        <ul className="task-list">
          { completedTasks.map((task, index) => (
            <TaskItem
              key={index}
              taskName={task}
              deleteTask={deleteTask}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
