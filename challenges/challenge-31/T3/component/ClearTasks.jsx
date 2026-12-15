import { useDispatch, useSelector } from "react-redux";
import { deleteDoneTasks } from "../store/tasksSlice";

const ClearTasks = () => {
    const tasks = useSelector((state) => state.tasks);

    const dispatch = useDispatch();

    return (
        <div>
            <hr />

            <div>
                Completed: {tasks.filter((task) => task.completed).length}
            </div>
            <div>Pending: {tasks.filter((task) => !task.completed).length}</div>
            <div>Total: {tasks.length}</div>

            <button onClick={() => dispatch(deleteDoneTasks())}>
                Clear completed
            </button>
        </div>
    );
};

export default ClearTasks;
