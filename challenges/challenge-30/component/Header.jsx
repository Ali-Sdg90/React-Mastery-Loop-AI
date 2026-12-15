import { useContext } from "react";
import { cardContext } from "../store/ProductContext";

const Header = () => {
    const { state } = useContext(cardContext);

    return <div>ITEMS: {state.itemCounter}</div>;
};

export default Header;
