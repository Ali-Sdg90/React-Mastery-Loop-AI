## `App.jsx`

```jsx
import { Provider } from "react-redux";
import AddNewTask from "./component/AddNewTask";
import Tasks from "./component/Tasks";
import ClearTasks from "./component/ClearTasks";
import { store } from "./store/store";

const App = () => {
    return (
        <Provider store={store}>
            <AddNewTask />
            <Tasks />
            <ClearTasks />
        </Provider>
    );
};

export default App;
```

## `component/AddNewTask.jsx`

```jsx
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
```

## `component/ClearTasks.jsx`

```jsx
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
```

## `component/Tasks.jsx`

```jsx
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
```

## `component/Tasks.module.scss`

```scss
.completed {
    text-decoration: line-through;
}
```

## `store/filterSlice.js`

```js
import { createSlice } from "@reduxjs/toolkit";

const setFilters = ["All", "Pending", "Done"];

const filterSlice = createSlice({
    name: "activeFilter",

    initialState: setFilters[0],

    reducers: {
        updateFilter: (state, action) => {
            if (setFilters.includes(action.payload)) {
                return action.payload;
            } else {
                return state;
            }
        },
    },
});

export const { updateFilter } = filterSlice.actions;

export default filterSlice.reducer;
```

## `store/store.js`

```js
import { configureStore } from "@reduxjs/toolkit";

import tasksSlice from "./tasksSlice";
import filterSlice from "./filterSlice";

export const store = configureStore({
    reducer: { tasks: tasksSlice, filter: filterSlice },
});
```

## `store/tasksSlice.js`

```js
import { createSlice } from "@reduxjs/toolkit";

const initialTasks = [
    { id: 1, title: "Learn Redux Toolkit", completed: true },
    { id: 2, title: "Review pull requests", completed: false },
    { id: 3, title: "Prepare for interview", completed: false },
];

const tasksSlice = createSlice({
    name: "tasks",

    initialState: initialTasks,

    reducers: {
        addNewTask: (state, action) => {
            state.push(action.payload);
        },

        deleteTask: (state, action) => {
            return state.filter((task) => task.id !== action.payload);
        },

        updataTask: (state, action) => {
            const selectedTask = state.find(
                (task) => task.id === action.payload,
            );

            if (selectedTask) {
                selectedTask.completed = !selectedTask.completed;
            }
        },

        deleteDoneTasks: (state) => {
            return state.filter((item) => !item.completed);
        },
    },
});

export const { addNewTask, deleteTask, updataTask, deleteDoneTasks } =
    tasksSlice.actions;

export default tasksSlice.reducer;
```
