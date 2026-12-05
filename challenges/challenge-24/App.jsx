import { useEffect, useState } from "react";

const App = () => {
    const [number, setNumber] = useState(0);
    const [string, setString] = useState(0);

    useEffect(() => {
        console.log(1);
    });

    useEffect(() => {
        console.log(2);
    }, []);

    useEffect(() => {
        console.log(3);
    }, [number, setNumber]);

    return (
        <button onClick={() => setString((prev) => prev + 1)}>{string}</button>
    );
};

export default App;
