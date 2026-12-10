import { useEffect, useState } from "react";
import { CartContext } from "./CartContext";

const CartProvider = ({ children }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        console.log("products >>", products);
    }, [products]);

    return (
        <>
            <CartContext.Provider value={{ products, setProducts }}>
                {children}
            </CartContext.Provider>
        </>
    );
};

export default CartProvider;
