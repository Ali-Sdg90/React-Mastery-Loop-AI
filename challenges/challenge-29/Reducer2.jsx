import { useReducer, useState } from "react";

const reducer = (state, action) => {
    switch (action.type) {
        case "add":
            return state + action.payload;
        case "min":
            if (state < action.payload) {
                return state;
            }
            return state - action.payload;
        case "reset":
            return 1000;
        case "set":
            return action.payload;
        default:
            return state;
    }
};

const Reducer2 = () => {
    const [amountValue, setAmountValue] = useState(250);
    const [state, dispatch] = useReducer(reducer, 1000);

    return (
        <div>
            <div>Balance: {state}</div>

            <div>
                <input
                    type="number"
                    value={amountValue}
                    onChange={(e) => setAmountValue(+e.target.value)}
                />
            </div>

            <div>
                <button
                    // disabled={state === 0}
                    onClick={() =>
                        dispatch({ type: "min", payload: amountValue })
                    }
                >
                    Withdraw
                </button>
                <button
                    onClick={() =>
                        dispatch({ type: "add", payload: amountValue })
                    }
                >
                    Deposit
                </button>
                <button onClick={() => dispatch({ type: "reset" })}>
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Reducer2;
