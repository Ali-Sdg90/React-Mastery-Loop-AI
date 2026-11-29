import { useEffect, useRef, useState } from "react";

const URL = "https://dummyjson.com/posts?limit=5&delay=3000";

const App2 = () => {
    const [getData, setGetData] = useState(0);

    const signalRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();

        signalRef.current = controller;

        const getData = async () => {
            try {
                const request = await fetch(URL, {
                    signal: controller.signal,
                });

                if (signalRef.current !== controller) {
                    return;
                }

                const data = await request.json();

                console.log("DATA >>", data);
            } catch (error) {
                if (signalRef.current !== controller) {
                    return;
                }

                if (controller.signal.aborted) {
                    console.error("Aborted");
                } else {
                    console.error(error);
                }
            } finally {
                if (signalRef.current === controller) {
                    signalRef.current = null;
                }
            }
        };

        getData();

        return () => {
            controller.abort();
        };
    }, [getData]);

    const cancelFetch = () => {
        signalRef.current?.abort();
    };

    return (
        <div>
            <button onClick={() => setGetData((prev) => prev + 1)}>
                Fetch
            </button>
            <button onClick={cancelFetch}> Cancel</button>
        </div>
    );
};

export default App2;
