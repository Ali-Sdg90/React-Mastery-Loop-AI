import { useDispatch, useSelector } from "react-redux";
import { add1, addN, min1 } from "../store/counterSlice";

const Calculator = () => {
    const counter = useSelector((state) => state.myCounter.count);

    const dispatch = useDispatch();

    return (
        <div>
            <div>Counter</div>
            <div>{counter}</div>

            <div>
                <button onClick={() => dispatch(add1())}>+1</button>
                <button onClick={() => dispatch(addN(5))}>+5</button>
                <button onClick={() => dispatch(min1())}>-1</button>
            </div>
        </div>
    );
};

export default Calculator;
