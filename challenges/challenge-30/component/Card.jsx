import { useContext } from "react";
import { cardContext } from "../store/ProductContext";

const Card = () => {
    const { state, dispatch } = useContext(cardContext);

    return (
        <div>
            {Object.keys(state.card).map((item) => (
                <div key={item}>
                    {item}: {state.card[item].amount} -{" "}
                    {state.card[item].totalPrice}
                    <button
                        onClick={() =>
                            dispatch({
                                type: "INCREASE_QUANTITY",
                                payload: { amount: 3, id: state.card[item].id },
                            })
                        }
                    >
                        Add 3
                    </button>
                    <button
                        onClick={() => {
                            if (state.card[item].amount > 3) {
                                dispatch({
                                    type: "DECREASE_QUANTITY",
                                    payload: {
                                        amount: 3,
                                        id: state.card[item].id,
                                    },
                                });
                            } else if (state.card[item].amount === 3) {
                                dispatch({
                                    type: "REMOVE_PRODUCT",
                                    payload: {
                                        id: state.card[item].id,
                                    },
                                });
                            } else {
                                console.log("You Can not remove more!!1!");
                            }
                        }}
                    >
                        Min 3
                    </button>
                    <button
                        onClick={() =>
                            dispatch({
                                type: "REMOVE_PRODUCT",
                                payload: {
                                    id: state.card[item].id,
                                },
                            })
                        }
                    >
                        Delete
                    </button>
                </div>
            ))}

            <div>Total Price: {state.moneyCounter}</div>
        </div>
    );
};

export default Card;
