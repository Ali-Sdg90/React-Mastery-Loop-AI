import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Header = () => {
    const { products } = useContext(CartContext);

    return <div>Total Amount: {products.length}</div>;
};

export default Header;
