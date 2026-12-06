import styles from "./ProductCard.module.scss";
import { useState } from "react";

const ProductCard = () => {
    const [isActive, setIsActive] = useState(false);

    return (
        <div className={`${styles.container} ${isActive ? styles.active : ""}`}>
            <h3 className={`${styles.itemName} ${isActive ? styles.active : ""}`}>
                Wireless Mouse
            </h3>
            <div>90 $</div>

            <button
                onClick={() => setIsActive((prev) => !prev)}
                className={`${styles.btn} ${isActive ? styles.active : ""}`}
            >
                Click me
            </button>
        </div>
    );
};

export default ProductCard;
