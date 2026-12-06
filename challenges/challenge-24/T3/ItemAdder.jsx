import { memo, useState } from "react";

const ItemAdder = () => {
    const [counter, setCounter] = useState(0);

    console.log("COUNTER");

    return (
        <div>
            <button onClick={() => setCounter((prev) => prev + 1)}>Add</button>
            <span>
                {" "}
                {"==>"} {counter}
            </span>
        </div>
    );
};

export default memo(ItemAdder);
