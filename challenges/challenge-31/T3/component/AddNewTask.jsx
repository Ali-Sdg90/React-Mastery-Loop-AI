import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNewTask } from "../store/tasksSlice";

const AddNewTask = () => {
    const [input, setInput] = useState("");

    const tasks = useSelector((state) => state.tasks);

    const allTasks = tasks.length;

    const doneTasks = tasks.filter((task) => task.completed).length;

    const dispatch = useDispatch();

    return (
        <div>
            <div>
                completed: {doneTasks}/{allTasks}
            </div>

            <input
                type="text"
                onChange={(e) => setInput(e.target.value)}
                value={input}
            />
            <button
                disabled={!input}
                onClick={() => {
                    const newTask = {
                        id: crypto.randomUUID(),
                        title: input,
                        completed: false,
                    };

                    dispatch(addNewTask(newTask));
                    setInput("");
                }}
            >
                Add
            </button>
        </div>
    );
};

export default AddNewTask;
