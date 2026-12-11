import { useEffect, useRef, useState } from "react";

const URL = "https://dummyjson.com/users?limit=5&delay=1000";

const App = () => {
    const [fetchAgain, setFetchAgain] = useState(0);
    const [getData, setGetData] = useState({
        data: [],
        loading: true,
        error: null,
    });

    const controllerRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();

        controllerRef.current = controller;

        const timeout = AbortSignal.timeout(5000);

        const combinedController = AbortSignal.any([
            controller.signal,
            timeout,
        ]);

        const fetchData = async () => {
            try {
                setGetData((prev) => {
                    return {
                        ...prev,
                        loading: true,
                        error: null,
                    };
                });

                const res = await fetch(URL, {
                    signal: combinedController,
                });

                if (!res.ok) {
                    throw new Error(`Http Error ${res.status}`);
                }

                if (controllerRef.current !== controller) {
                    return;
                }

                const data = await res.json();

                console.log("DATA >>", data);

                if (controllerRef.current !== controller) {
                    return;
                }

                setGetData((prev) => {
                    return {
                        ...prev,
                        data: data.users,
                    };
                });
            } catch (error) {
                if (controllerRef.current !== controller) {
                    return;
                }
                if (controller.signal.aborted) {
                    console.error("Aborted");
                } else {
                    console.error("error >>", error);
                    setGetData((prev) => {
                        return {
                            ...prev,
                            error: error.message,
                        };
                    });
                }
            } finally {
                if (controllerRef.current === controller) {
                    controllerRef.current = null;

                    setGetData((prev) => {
                        return {
                            ...prev,
                            loading: false,
                        };
                    });
                }
            }
        };

        fetchData();

        return () => {
            if (controllerRef.current === controller) {
                controllerRef.current = null;
            }
            controller.abort();
        };
    }, [fetchAgain]);

    return (
        <div>
            <button
                // disabled={getData.loading}
                onClick={() => setFetchAgain((prev) => prev + 1)}
            >
                Fetch Again
            </button>

            <button
                // disabled={!getData.loading}
                onClick={() => controllerRef.current?.abort()}
            >
                Cancel
            </button>

            {getData.loading && <h3>Loading...</h3>}

            {getData.data.length > 0 && (
                <>
                    <div>Users: {getData.data.length}</div>

                    {getData.data.map((data) => (
                        <div key={data.id}>{data.firstName}</div>
                    ))}
                </>
            )}

            {getData.error && <h3>{getData.error}</h3>}
        </div>
    );
};

export default App;
