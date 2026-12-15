import { configureStore } from "@reduxjs/toolkit";

import tasksSlice from "./tasksSlice";
import filterSlice from "./filterSlice";

export const store = configureStore({
    reducer: { tasks: tasksSlice, filter: filterSlice },
});
