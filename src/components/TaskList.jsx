import TaskItem from './TaskItem'

function TaskList ({ tasks }){

    return(
        <ul className="list-group">
            {tasks.map((task) => {
                return(
                <TaskItem
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    priority={task.priority}
                    dueDate={task.dueDate}
                    completed={task.completed}
                />
                )
            })}
        </ul>
    )
}

export default TaskList