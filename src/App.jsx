import { useState, useEffect } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Filters from './components/Filters'

function App() {
  const [tasks, setTasks] = useState(() => {
      const savedTasks = localStorage.getItem("tasks")
      return savedTasks ? JSON.parse(savedTasks) : []
  })

  useEffect(() => {
      localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const [filter, setFilter] = useState("todas")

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

  const filteredTasks = tasks.filter(task => {
    if (filter === "todas") {
        return true
    }

    if (filter === "pendientes") {
        return !task.completed
    }

    if (filter === "completadas") {
        return task.completed
    }

    return false
  })

  const pendingTasks = tasks.filter(task => {
    return !task.completed
  }).length

  return (
    <>
      <TaskForm addTask={addTask}/>
      <Filters setFilter={setFilter}/>
      <p>Tareas pendientes: {pendingTasks}</p>
      <TaskList tasks={filteredTasks} toggleTask={toggleTask} deleteTask={deleteTask} />
    </>
  )
}

export default App
