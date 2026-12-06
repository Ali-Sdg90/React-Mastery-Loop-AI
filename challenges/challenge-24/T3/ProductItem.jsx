import { memo } from "react";

const ProductItem = ({ data, deleteItem }) => {
    console.log("ITEM");

    return (
        <div
            style={{
                border: "1px solid #ffffff6a",
                display: "flex",
                gap: "20px",
            }}
        >
            <h3>
                {data.name}
            </h3>
            <h4>{data.price}</h4>
            <button onClick={() => deleteItem(data.id)}>Delete</button>
        </div>
    );
};

export default memo(ProductItem);
