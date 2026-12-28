function TaskItem ({ id, title, priority, dueDate, completed }){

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
        </li>
    )
}

export default TaskItem