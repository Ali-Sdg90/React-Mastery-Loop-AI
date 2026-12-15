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
