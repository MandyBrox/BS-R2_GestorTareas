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

  function deleteTask(id){
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id))
  }

  return (
    <>
      <TaskForm addTask={addTask}/>
      <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
    </>
  )
}

export default App
