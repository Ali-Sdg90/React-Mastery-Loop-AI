## `App.jsx`

```jsx
import { Provider } from "react-redux";
import { store } from "./store/store";
import Header from "./components/Header";
import UserList from "./components/UserList";
import FavUser from "./components/FavUser";

const App = () => {
    return (
        <Provider store={store}>
            <Header />
            <hr/>
            <UserList/>
            <hr/>
            <FavUser/>
        </Provider>
    );
};

export default App;
```

## `components/FavUser.jsx`

```jsx
import { useSelector } from "react-redux";

const FavUser = () => {
    const favUser = useSelector((state) => state.userData);
    return (
        <div>
            <h3>Favorites:</h3>

            {favUser.length === 0 && <h4>No Favorite.</h4>}

            {favUser.map((user) => (
                <div key={user.id}>
                    {Object.entries(user).map(([key, value]) => (
                        <div key={key}>
                            {key}: {value}
                        </div>
                    ))}
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default FavUser;
```

## `components/Header.jsx`

```jsx
import { useSelector } from "react-redux";

const Header = () => {
    const favUser = useSelector((state) => state.userData);

    return <div>Amount: {favUser.length}</div>;
};

export default Header;
```

## `components/UserList.jsx`

```jsx
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser, users } from "../store/userDataSlice";
import { useEffect } from "react";

const UserList = () => {
    const dispatch = useDispatch();

    const favUsers = useSelector((state) => state.userData);

    const favChecker = (id) => {
        const isUserFav = favUsers.find((user) => user.id === id);

        if (isUserFav) {
            return true;
        } else {
            return false;
        }
    };

    useEffect(() => {
        console.log(favUsers);
    }, [favUsers]);

    return (
        <div>
            {users.map((user) => (
                <div key={user.id}>
                    {Object.entries(user).map(([key, value]) => (
                        <div key={key}>
                            {key}: {value}
                        </div>
                    ))}
                    <button
                        onClick={() =>
                            favChecker(user.id)
                                ? dispatch(removeUser(user.id))
                                : dispatch(addUser(user.id))
                        }
                    >
                        {favChecker(user.id) ? "remove from Fav" : "Add to fav"}
                    </button>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default UserList;
```

## `store/store.js`

```js
import { configureStore } from "@reduxjs/toolkit";
import userDataSlice from './userDataSlice';

export const store = configureStore({
    reducer:{
        userData : userDataSlice
    }
})
```

## `store/userDataSlice.js`

```js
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
```
