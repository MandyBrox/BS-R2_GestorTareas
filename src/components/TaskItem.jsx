import { useState } from 'react'

function TaskItem ({ id, title, priority, dueDate, completed, toggleTask, deleteTask }){
    const [showModal, setShowModal] = useState(false)

    return(
        <>
        <li className="list-group-item d-flex justify-content-between align-items-center">
            <div>
                <span className={completed ? "text-decoration-line-through" : ""}>{title}</span>
                {dueDate}
            </div>
            <div>
                <span className={`badge ${priority ==='alta' ? "bg-danger" : priority === 'media' ? "bg-warning text-dark" : "bg-success"}`}>
                    {priority}</span>
            </div>

            <button type="button"
              onClick={() => toggleTask(id)}
              className="btn btn-primary">
                {completed ? "Reabrir" : "Completar"}
            </button>

            <button type="button"
              onClick={() => setShowModal(true)}
              className="btn btn-danger btn-sm">
                Eliminar
            </button>
        </li>

        {showModal && (
            <div className="modal d-block show">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Confirmar eliminación</h5>
                        </div>
                        <div className="modal-body">
                            ¿Seguro que quieres eliminar esta tarea?
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setShowModal(false)}
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                    deleteTask(id) 
                                    setShowModal(false)
                                }}
                            >
                            Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}
        </>
    )
}

export default TaskItem