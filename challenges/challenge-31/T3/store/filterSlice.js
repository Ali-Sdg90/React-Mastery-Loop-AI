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
