import { useEffect, useState } from "react";
import Input from "./Input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import TabBtn from "./TabBtn";

const App = () => {
    const [input, setInput] = useState("");
    const [counter, setCounter] = useState(0);

    const queryClient = useQueryClient();

    const { data, mutate } = useMutation({
        mutationFn: async (body) => {
            const res = await fetch("https://dummyjson.com/products/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            });

            if (!res.ok) {
                throw new Error("Error");
            }

            const data = await res.json();

            console.log(data);

            return data;
        },

        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ["products"] }),
    });

    useEffect(() => {
        if (!counter) return;

        let index = 0;

        const counterInterval = setInterval(() => {
            console.log(index++, "hi");
        }, counter * 500);

        return () => {
            clearInterval(counterInterval);
        };
    }, [counter]);

    return (
        <div>
            <h1>Hi :D</h1>

            <TabBtn setCounter={setCounter} />

            <Input setInput={setInput} />

            <button
                onClick={() =>
                    mutate({
                        title: input,
                        price: 1200,
                        stock: 10,
                    })
                }
            >
                Add test
            </button>

            {data && (
                <div>
                    {Object.entries(data).map(([key, value]) => (
                        <div key={key}>
                            {key}: {value}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default App;
