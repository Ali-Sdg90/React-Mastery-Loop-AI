## `App.jsx`

```jsx
import ProductProvider from "./store/ProductProvider";
import Header from "./component/Header";
import ProductList from "./component/ProductList";
import Card from "./component/Card";

import style from "./App.module.scss";

const App = () => {
    return (
        <div className={style.container}>
            <h3>Shopping Site</h3>

            <ProductProvider>
                <Header />
                <ProductList />
                <Card />
            </ProductProvider>

            <h3 className={style.footer}>Footer</h3>
        </div>
    );
};

export default App;
```

## `App.module.scss`

```scss
.container {
    display: grid;
    gap: 10px;

    .footer {
        position: absolute;
        bottom: 0;
    }
}
```

## `component/Card.jsx`

```jsx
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
```

## `component/Header.jsx`

```jsx
import { useContext } from "react";
import { cardContext } from "../store/ProductContext";

const Header = () => {
    const { state } = useContext(cardContext);

    return <div>ITEMS: {state.itemCounter}</div>;
};

export default Header;
```

## `component/ProductList.jsx`

```jsx
import { useContext } from "react";
import style from "./ProductList.module.scss";
import { cardContext } from "../store/ProductContext";
import { products } from "../constant";

const ProductList = () => {
    const { dispatch } = useContext(cardContext);

    return (
        <div className={style.component}>
            {products.map((product, index) => (
                <div
                    key={product.id}
                    style={{ display: "flex", width: "100%" }}
                >
                    <span>{index + 1}. </span>
                    <div className={style.row}>
                        <div className={style.right}>
                            <div>{product.name}</div>
                            <div>{product.price}</div>
                        </div>
                        <button
                            className={style.left}
                            onClick={() =>
                                dispatch({
                                    type: "ADD_PRODUCT",
                                    payload: { id: product.id },
                                })
                            }
                        >
                            Add +
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
```

## `component/ProductList.module.scss`

```scss
.component {
    .row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        margin-left: 10px;

        .left {
            display: grid;
        }

        .right {
            border-radius: 20px;
        }
    }
}
```

## `constant.js`

```js
export const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mouse", price: 50 },
    { id: 3, name: "Keyboard", price: 100 },
    { id: 4, name: "Monitor", price: 300 },
];
```

## `store/ProductContext.jsx`

```jsx
import { createContext } from "react";

export const cardContext = createContext(null);
```

## `store/ProductProvider.jsx`

```jsx
import { useEffect, useReducer } from "react";
import { cardContext } from "./ProductContext";
import { products } from "../constant";

const reducer = (state, action) => {
    const { type, payload } = action;

    if (type === "CLEAR_CART") {
        return {};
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
                ...state,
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
                ...state,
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
                ...state,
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
    }
};

const ProductProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, {
        itemCounter: 0,
        moneyCounter: 0,
        card: {},
    });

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
```
