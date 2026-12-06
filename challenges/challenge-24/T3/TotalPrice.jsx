import { memo } from "react";

const TotalPrice = ({ totalPrice }) => {
    console.log("PRICE");

    return <div>Total Price: {totalPrice}</div>;
};

export default memo(TotalPrice);
