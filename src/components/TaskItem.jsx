function TaskItem ({ id, title, priority, dueDate, completed, toggleTask }){

    return(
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
        </li>
    )
}

export default TaskItem