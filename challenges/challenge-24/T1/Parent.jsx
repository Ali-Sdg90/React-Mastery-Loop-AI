import { useCallback, useState } from "react";
import Child from "./Child";

const Parent = () => {
    const [name, setName] = useState("");
    const [age, setAge] = useState(0);

    console.log("PARENT RENDER");

    const getData = useCallback(() => {
        console.log("GETTING DATA...");
    }, []);

    return (
        <div>
            <div>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />
            </div>

            <div>
                <Child getData={getData} />
            </div>
        </div>
    );
};

export default Parent;
