import { useDispatch, useSelector } from "react-redux";

import style from "./Tasks.module.scss";
import { deleteTask, updataTask } from "../store/tasksSlice";
import { updateFilter } from "../store/filterSlice";

const setFilters = ["All", "Pending", "Done"];

const Tasks = () => {
    const tasks = useSelector((state) => state.tasks);
    const filter = useSelector((state) => state.filter);

    const filteredTasks = tasks.filter((task) => {
        switch (filter) {
            case "Done":
                return task.completed;
            case "Pending":
                return !task.completed;
            case "All":
                return task;
        }
    });

    const dispatch = useDispatch();

    return (
        <div style={{ marginTop: "20px" }}>
            {setFilters.map((item) => (
                <button
                    key={item}
                    style={filter === item ? { opacity: 1 } : { opacity: 0.8 }}
                    onClick={() => dispatch(updateFilter(item))}
                >
                    {item}
                </button>
            ))}

            <br />
            <br />
            <hr />

            {filteredTasks.map((task, index) => (
                <div key={task.id}>
                    <span>{index}. </span>
                    <span className={task.completed ? style.completed : ""}>
                        {task.title}
                    </span>
                    <button onClick={() => dispatch(updataTask(task.id))}>
                        Change State
                    </button>
                    <button onClick={() => dispatch(deleteTask(task.id))}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Tasks;
