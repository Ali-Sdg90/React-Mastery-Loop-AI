import { useEffect, useRef, useState } from "react";

const URL = "https://dummyjson.com/posts?limit=5&delay=2000";
const token = 12445;

const App = () => {
    const [listData, setListData] = useState({
        data: [],
        error: null,
        isLoading: true,
    });

    const [reloadPage, setReloadPage] = useState(0);

    const controllerRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();

        controllerRef.current = controller;

        const timeOut = AbortSignal.timeout(1000);

        const combinedSignal = AbortSignal.any([controller.signal, timeOut]);

        const fetchData = async () => {
            setListData((prev) => {
                return {
                    ...prev,
                    isLoading: true,
                    error: null,
                };
            });

            try {
                const response = await fetch(URL, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    signal: combinedSignal,
                });

                if (controller !== controllerRef.current) {
                    return;
                }

                if (!response.ok) {
                    throw new Error(`Http Error ${response.status}`);
                }

                const data = await response.json();

                if (controller !== controllerRef.current) {
                    return;
                }

                console.log("data >>", data);

                setListData((prev) => {
                    return { ...prev, data: data.posts };
                });
            } catch (error) {
                if (controller !== controllerRef.current) {
                    return;
                }

                if (controller.signal.aborted) {
                    console.error("ABORTED");

                    setListData((prev) => {
                        return {
                            ...prev,
                            error: "ABORTED",
                        };
                    });
                    return;
                } else if (combinedSignal.reason?.name) {
                    console.error("Timed-out");

                    setListData((prev) => {
                        return {
                            ...prev,
                            error: "Timed-out",
                        };
                    });
                } else {
                    console.error("Error >>", error.message);

                    setListData((prev) => {
                        return {
                            ...prev,
                            error: error.message,
                        };
                    });
                }
            } finally {
                if (controller === controllerRef.current) {
                    controllerRef.current = null;

                    setListData((prev) => {
                        return {
                            ...prev,
                            isLoading: false,
                        };
                    });
                }
            }
        };

        fetchData();

        return () => {
            controller.abort();
        };
    }, [reloadPage]);

    const cancelData = () => {
        console.log("Click Abort");

        controllerRef.current?.abort();
    };

    return (
        <div>
            <button onClick={() => setReloadPage((prev) => prev + 1)}>
                Fetch Again
            </button>
            <button onClick={cancelData}>Cancel</button>

            {listData.isLoading && <h3>Loading...</h3>}
            {listData.data?.length > 0 &&
                listData.data.map((item) => (
                    <div key={item.id}>
                        {item.title} - {item.views}
                    </div>
                ))}
            {listData.error && <h3>Error: {listData.error}</h3>}
        </div>
    );
};

export default App;
