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
    <main className="app-container">
      <header className="text-center mb-4">
        <h1 className="fw-bold app-title">MI LISTA DE TAREAS</h1>
        <p className="app-subtitle">Organiza tu día</p>
      </header>
      <TaskForm addTask={addTask}/>
      <div className="task-toolbar d-flex flex-wrap justify-content-between align-items-center gap-3 p-3 mb-3">
        <p className="mb-0 pending-counter">
            <span className="counter-label">Tareas pendientes</span>
            <span className="counter-number">{pendingTasks}</span>
        </p>
        <Filters filter={filter} setFilter={setFilter}/>
      </div>
      <TaskList tasks={filteredTasks} toggleTask={toggleTask} deleteTask={deleteTask} />
    </main>
  )
}

export default App
