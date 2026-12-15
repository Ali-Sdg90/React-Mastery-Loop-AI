import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",

    initialState: {
        count: 0,
    },

    reducers: {
        add1: (state) => {
            state.count += 1;
        },

        min1: (state) => {
            state.count -= 1;
        },

        addN: (state, action) => {
            state.count += action.payload;
        },

        reset: (state) => {
            state.count = 0;
        },
    },
});

export const { add1, min1, addN, reset } = counterSlice.actions;

export default counterSlice.reducer;
