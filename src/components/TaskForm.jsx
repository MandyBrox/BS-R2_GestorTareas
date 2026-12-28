import { useState } from 'react'

function TaskForm(){
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState("media")
  const [dueDate, setDueDate] = useState("")

  return(
    <form>

    <div className="mb-3">
        <label htmlFor="title" className="form-label">Título</label>
        <input type="text" className="form-control" id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Introduce el título"/>
    </div>

    <div className="mb-3">
        <label htmlFor="priority" className="form-label">Prioridad</label>
        <select id="priority" className="form-select"  value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option>Selecciona una opción</option>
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