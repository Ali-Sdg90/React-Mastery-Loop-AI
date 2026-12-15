import { useReducer, useState } from "react";

const reducerData = {
    value: 1000,
    error: null,
};

const reducer = (state, action) => {
    if (action.payload < 0) {
        return {
            ...state,
            error: "DON'T GIMME NEGATIVE NUMBER!",
        };
    }

    switch (action.type) {
        case "add":
            return {
                value: state.value + action.payload,
                error: null,
            };

        case "min":
            console.log(state.value, action.payload);

            if (state.value >= action.payload) {
                return {
                    value: state.value - action.payload,
                    error: null,
                };
            } else {
                console.log("IN");

                return {
                    ...state,
                    error: "MANFI NUMBER IS NO NO!",
                };
            }

        case "reset":
            return reducerData;

        default:
            return state;
    }
};

const Reducer2 = () => {
    const [amountValue, setAmountValue] = useState(250);
    
    const [state, dispatch] = useReducer(reducer, reducerData);

    return (
        <div>
            <div>Balance: {state.value}</div>

            <div>
                <input
                    type="number"
                    value={amountValue}
                    onChange={(e) => setAmountValue(+e.target.value)}
                />
            </div>

            <h3>{state.error && state.error}</h3>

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
