import DebouncedInput from "./utils/DebouncedInput";

const Input = ({ setInput }) => {
    return <DebouncedInput delay={500} onChange={setInput} />;
};

export default Input;
