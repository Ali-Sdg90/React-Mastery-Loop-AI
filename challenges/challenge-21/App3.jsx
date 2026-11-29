import { useEffect, useRef, useState } from "react";

const URL = "https://dummyjson.com/posts?limit=5&delay=3000";

const App3 = () => {
    const controllerRef = useRef(null);
    const [refresh, setRefresh] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        controllerRef.current = controller;

        const getData = async () => {
            try {
                const response = await fetch(URL, {
                    signal: controller.signal,
                });

                if (controllerRef.current !== controller) {
                    return;
                }

                if (!response.ok) {
                    throw new Error(`Http Error ${response.status}`);
                }

                const data = await response.json();

                if (controllerRef.current !== controller) {
                    return;
                }

                console.log(data?.posts?.[0]?.title);
            } catch (error) {
                if (controllerRef.current !== controller) {
                    return;
                }
                if (controller.signal.aborted) {
                    console.error("Aborted");
                } else {
                    console.error(error);
                }
            } finally {
                if (controllerRef.current === controller) {
                    controllerRef.current = null;
                }
            }
        };

        getData();

        return () => {
            controller.abort();
        };
    }, [refresh]);

    const cancelFetch = () => {
        controllerRef.current?.abort();
    };

    return (
        <div>
            <button onClick={() => setRefresh((prev) => prev + 1)}>
                Fetch
            </button>
            <button onClick={cancelFetch}>Cancel</button>
        </div>
    );
};

export default App3;
