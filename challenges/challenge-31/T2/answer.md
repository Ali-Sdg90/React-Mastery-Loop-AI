## `App.jsx`

```jsx
import { Provider } from "react-redux";
import Calculator from "./component/Calculator";
import Reset from "./component/Reset";
import { store } from "./store/store";

const App = () => {
    return (
        <Provider store={store}>
            <Calculator />
            <Reset />
        </Provider>
    );
};

export default App;
```

## `component/Calculator.jsx`

```jsx
import { useDispatch, useSelector } from "react-redux";
import { add1, addN, min1 } from "../store/counterSlice";

const Calculator = () => {
    const counter = useSelector((state) => state.myCounter.count);

    const dispatch = useDispatch();

    return (
        <div>
            <div>Counter</div>
            <div>{counter}</div>

            <div>
                <button onClick={() => dispatch(add1())}>+1</button>
                <button onClick={() => dispatch(addN(5))}>+5</button>
                <button onClick={() => dispatch(min1())}>-1</button>
            </div>
        </div>
    );
};

export default Calculator;
```

## `component/Reset.jsx`

```jsx
import { useDispatch } from "react-redux";
import { reset } from "../store/counterSlice";

const Reset = () => {
    const dispatch = useDispatch();

    return (
        <div>
            <button onClick={() => dispatch(reset())}>Reset</button>
        </div>
    );
};

export default Reset;
```

## `store/counterSlice.js`

```js
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",

    initialState: {
        count: 0,
    },

    reducers: {
        add1: (state) => {
            return state + 1;
        },

        min1: (state) => {
            return state - 1;
        },

        addN: (state, action) => {
            return state + action.payload;
        },

        reset: () => {
            return 0;
        },
    },
});

export const { add1, min1, addN, reset } = counterSlice.actions;

export default counterSlice.actions;
```

## `store/store.js`

```js
import { configureStore } from "@reduxjs/toolkit";

import counterSlice from "./counterSlice";

export const store = configureStore({
    reducer: {
        myCounter: counterSlice,
    },
});
```
