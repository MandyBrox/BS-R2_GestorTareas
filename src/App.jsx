import { useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskItem'

function App() {
  const [tasks, setTasks] = useState([])

  function addTask(task) {
    setTasks(prevTasks => [...prevTasks, task])
  }

  return (
    <>
      <TaskForm addTask={addTask}/>
      <TaskList tasks={tasks} />
    </>
  )
}

export default App
