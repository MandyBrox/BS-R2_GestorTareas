import { useState } from 'react'

function TaskForm({ addTask }){
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState("media")
  const [dueDate, setDueDate] = useState("")
  const [touched, setTouched] = useState(false)

  const tituloValido = title.trim().length >= 3;

  function handleSubmit(e){
    e.preventDefault()
    setTouched(true)
    if (!tituloValido) {
        return
    }

    const nuevaTarea = {
      id: Date.now(),
      title,
      priority,
      dueDate,
      completed: false
    }

    addTask(nuevaTarea)

    setTitle("")
    setPriority("media")
    setDueDate("")
    setTouched(false)
  }

  return(
    <form onSubmit={handleSubmit}>

    <div className="mb-3">
        <label htmlFor="title" className="form-label">Título</label>
        <input type="text" className={`form-control ${touched && !tituloValido ? "is-invalid" : ""}`} onBlur={() => setTouched(true)} id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Introduce el título"/>
            {touched && !tituloValido && (
                <div className="invalid-feedback">
                    No has introducido un título válido.
                </div>
            )}
    </div>

    <div className="mb-3">
        <label htmlFor="priority" className="form-label">Prioridad</label>
        <select id="priority" className="form-select"  value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
        </select>
    </div>

    <div className="mb-3">
        <label htmlFor="dueDate" className="form-label" >Fecha límite</label>
        <input type="date" className="form-control" id="dueDate" value={dueDate} onChange={(e) => setDueDate(e.target.value)}/>
    </div>

    <button type="submit" className="btn btn-primary">Añadir tarea</button>

    </form>
  )

}

export default TaskForm