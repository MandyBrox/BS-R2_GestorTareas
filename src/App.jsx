import { useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'

function App() {
  const [tasks, setTasks] = useState([])

  function addTask(task) {
    setTasks(prevTasks => [...prevTasks, task])
  }

  return (
    <>
      <TaskForm addTask={addTask}/>
    </>
  )
}

export default App
