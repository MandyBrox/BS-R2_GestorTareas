import TaskItem from './TaskItem'

function TaskList ({ tasks, toggleTask, deleteTask }){

    return(
        <ul className="list-unstyled d-flex flex-column gap-2">
            {tasks.map((task) => {
                return(
                <TaskItem
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    priority={task.priority}
                    dueDate={task.dueDate}
                    completed={task.completed}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                />
                )
            })}
        </ul>
    )
}

export default TaskList