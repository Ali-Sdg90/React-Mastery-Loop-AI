import { useDispatch } from "react-redux";
import { reset } from "../store/counterSlice";

const Reset = () => {
    const dispatch = useDispatch();

    return (
        <div>
            <button onClick={() => dispatch(reset())}>Reset</button>
        </div>
    );
};

export default Reset;
