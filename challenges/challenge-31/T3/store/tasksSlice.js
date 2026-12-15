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
