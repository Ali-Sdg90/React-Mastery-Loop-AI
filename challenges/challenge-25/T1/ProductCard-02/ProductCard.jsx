import "./style.scss";
import { useState } from "react";

const ProductCard = () => {
    const [isActive, setIsActive] = useState(false);

    return (
        <div className={`container ${isActive ? "active" : ""}`}>
            <h3 className={`itemName ${isActive ? "active" : ""}`}>
                Wireless Mouse
            </h3>
            <div>90 $</div>

            <button
                onClick={() => setIsActive((prev) => !prev)}
                className={`btn ${isActive ? "active" : ""}`}
            >
                Click me
            </button>
        </div>
    );
};

export default ProductCard;
