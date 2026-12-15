import { useEffect, useReducer } from "react";
import { cardContext } from "./ProductContext";
import { products } from "../constant";

const initialState = {
    itemCounter: 0,
    moneyCounter: 0,
    card: {},
};

const reducer = (state, action) => {
    const { type, payload } = action;

    if (type === "CLEAR_CART") {
        return initialState;
    }

    const { name, price } = products.find(
        (product) => product.id === payload.id,
    );

    if (!state.card[name]) {
        state = {
            ...state,
            card: {
                ...state.card,
                [name]: {
                    id: payload.id,
                    amount: 0,
                    totalPrice: 0,
                },
            },
        };
    }

    switch (type) {
        case "ADD_PRODUCT":
            return {
                itemCounter: state.itemCounter + 1,
                moneyCounter: state.moneyCounter + price,
                card: {
                    ...state.card,
                    [name]: {
                        ...state.card[name],
                        amount: state.card[name].amount + 1,
                        totalPrice: state.card[name].totalPrice + price,
                    },
                },
            };

        case "INCREASE_QUANTITY":
            return {
                itemCounter: state.itemCounter + payload.amount,
                moneyCounter: state.moneyCounter + price * payload.amount,
                card: {
                    ...state.card,
                    [name]: {
                        ...state.card[name],
                        amount: state.card[name].amount + payload.amount,
                        totalPrice:
                            state.card[name].totalPrice +
                            payload.amount * price,
                    },
                },
            };

        case "DECREASE_QUANTITY":
            return {
                itemCounter: state.itemCounter - payload.amount,
                moneyCounter: state.moneyCounter - price * payload.amount,
                card: {
                    ...state.card,
                    [name]: {
                        ...state.card[name],
                        amount: state.card[name].amount - payload.amount,
                        totalPrice:
                            state.card[name].totalPrice -
                            payload.amount * price,
                    },
                },
            };

        case "REMOVE_PRODUCT": {
            const { [name]: item, ...newCard } = state.card;

            console.log("Deleted Item >>", item);

            return {
                itemCounter: state.itemCounter - item.amount,
                moneyCounter: state.moneyCounter - price * item.amount,
                card: newCard,
            };
        }

        default:
            console.error("Wrong dispatch type");
            return state;
    }
};

const ProductProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        console.log("CARD >>", state);
    }, [state]);

    return (
        <cardContext.Provider value={{ state, dispatch }}>
            {children}
        </cardContext.Provider>
    );
};

export default ProductProvider;
