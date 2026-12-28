import { useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

function App() {
  const [tasks, setTasks] = useState([])

  function addTask(task) {
    setTasks(prevTasks => [...prevTasks, task])
  }

  function toggleTask(id){
    setTasks(prevTasks => prevTasks.map(task => {
        if (task.id === id) {
          return {
              ...task,
              completed: !task.completed
          }
        }
        return task
    }))
  }

  return (
    <>
      <TaskForm addTask={addTask}/>
      <TaskList tasks={tasks} toggleTask={toggleTask} />
    </>
  )
}

export default App
