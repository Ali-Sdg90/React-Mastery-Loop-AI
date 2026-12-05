import { memo } from "react";

const Child = ({ products, deleteItem }) => {
    console.log("Child", products);

    return (
        <ol>
            {products?.length > 0 &&
                products.map((product, index) => (
                    <li
                        key={product.id}
                        style={{ borderBottom: "2px solid black" }}
                    >
                        <div>
                            {index}. {product.name}
                        </div>
                        <div>{product.price}</div>

                        <div>
                            <button onClick={() => deleteItem(product.id)}>
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
        </ol>
    );
};

export default memo(Child);
