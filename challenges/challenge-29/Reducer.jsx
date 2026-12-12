import { useReducer } from "react";

const initialValue = 10;

const reducer = (state, action) => {
    switch (action) {
        case "add1":
            return state + 1;
        case "min1":
            return state > 0 ? state - 1 : state;
        case "add5":
            return state + 5;
        case "reset":
            return initialValue;
        default:
            return state;
    }
};

const Reducer = () => {
    const [state, dispatch] = useReducer(reducer, initialValue);

    return (
        <div>
            <div>Count: {state}</div>

            <button onClick={() => dispatch("add1")}>Add1</button>
            <button onClick={() => dispatch("min1")}>Min1</button>
            <button onClick={() => dispatch("add5")}>Add5</button>
            <button onClick={() => dispatch("reset")}>Reset</button>
        </div>
    );
};

export default Reducer;
