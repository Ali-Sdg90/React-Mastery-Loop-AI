import { useRef } from "react";

const TabBtn = ({ setCounter }) => {
    const inputRef = useRef(null);

    const submitHandler = (e) => {
        e.preventDefault();

        setCounter(inputRef.current.value);
    };

    return (
        <form onSubmit={submitHandler}>
            <input type="text" ref={inputRef} />

            <button type="submit">Submit</button>
        </form>
    );
};

export default TabBtn;
