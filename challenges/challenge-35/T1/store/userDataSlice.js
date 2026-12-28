import { createSlice } from "@reduxjs/toolkit";

export const users = [
    { id: 0, name: "a1", age: 11 },
    { id: 1, name: "a2", age: 12 },
    { id: 2, name: "a3", age: 13 },
    { id: 3, name: "a4", age: 14 },
    { id: 4, name: "a5", age: 15 },
    { id: 5, name: "a6", age: 16 },
];

const findUser = (payload) => {
    const selectedUser = users.find((user) => user.id === payload);

    if (selectedUser) {
        return selectedUser;
    } else {
        return false;
    }
};

const userDataSlice = createSlice({
    name: "userSlice",

    initialState: [],

    reducers: {
        addUser: (state, action) => {
            const user = findUser(action.payload);

            if (user) {
                state.push(user);
            } else {
                return state;
            }
        },

        removeUser: (state, action) => {
            const user = findUser(action.payload);

            if (user) {
                return state.filter((item) => item.id !== user.id);
            } else {
                return state;
            }
        },

        removeAll: () => {
            return [];
        },
    },
});

export const { addUser, removeUser } = userDataSlice.actions;

export default userDataSlice.reducer;
