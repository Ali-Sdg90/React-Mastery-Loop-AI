import { useEffect, useRef } from "react";

const DebouncedInput = ({ onChange, delay = 500, ...props }) => {
    const timerRef = useRef(null);

    const handleChange = (e) => {
        const value = e.target.value;

        clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
            onChange(value);
        }, delay);
    };

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    return <input {...props} onChange={handleChange} />;
};

export default DebouncedInput;
