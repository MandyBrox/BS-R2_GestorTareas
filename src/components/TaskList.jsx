import TaskItem from './TaskItem'

function TaskList ({ tasks, toggleTask }){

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
                    toggleTask={toggleTask}
                />
                )
            })}
        </ul>
    )
}

export default TaskList