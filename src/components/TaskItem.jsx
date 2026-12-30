import { useState } from 'react'

function TaskItem ({ id, title, priority, dueDate, completed, toggleTask, deleteTask }){
    const [showModal, setShowModal] = useState(false)

    return(
        <>
        <li className="task-card d-flex flex-wrap justify-content-between align-items-center gap-3 p-3">
            <div className="flex-grow-1 me-3 text-start">
                <span className={`task-title ${completed ? "text-decoration-line-through" : ""}`}>
                    {title}
                </span>
                <small className="task-date ms-2">{dueDate}</small>
            </div>
            <div className="text-center me-4">
                <span className={`priority-badge priority-${priority}`}>
                    {priority}
                </span>
            </div>

            <div className="task-actions">
                <button type="button"
                onClick={() => toggleTask(id)}
                className="btn btn-sm task-btn btn-complete">
                    {completed ? "Reabrir" : "Completar"}
                </button>

                <button type="button"
                onClick={() => setShowModal(true)}
                className="btn btn-sm task-btn btn-delete">
                    Eliminar
                </button>
            </div>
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