import { useEffect, useRef, useState } from "react";

const URLS = {
    posts: "https://dummyjson.com/posts?limit=5&delay=2000",
    users: "https://dummyjson.com/users?limit=5&delay=3000",
    products: "https://dummyjson.com/products?limit=5&delay=1000",
};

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

        const timeOut = AbortSignal.timeout(4000);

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
                const responses = await Promise.all(
                    Object.keys(URLS).map((key) =>
                        fetch(URLS[key], {
                            method: "GET",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`,
                            },
                            signal: combinedSignal,
                        }),
                    ),
                );

                if (controller !== controllerRef.current) {
                    return;
                }

                const data = await Promise.all(
                    responses.map((response) => {
                        if (!response.ok) {
                            throw new Error(`Http Error ${response.status}`);
                        }

                        return response.json();
                    }),
                );

                if (controller !== controllerRef.current) {
                    return;
                }

                console.log("data >>", data);

                setListData((prev) => {
                    return { ...prev, data: data };
                });
            } catch (error) {
                if (controller !== controllerRef.current) {
                    return;
                }

                if (controller.signal.aborted) {
                    console.error("ABORTED");

                    return;
                } else if (combinedSignal.reason?.name === "TimeoutError") {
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
            {listData.data?.length > 0 && (
                <>
                    {listData.data?.[0]?.posts.map((item) => (
                        <div key={item.id}>
                            {item.title} - {item.views}
                        </div>
                    ))}
                    <hr />
                </>
            )}
            {listData.data?.length > 0 && (
                <>
                    {listData.data?.[1]?.users.map((item) => (
                        <div key={item.id}>
                            {item.firstName} - {item.lastName}
                        </div>
                    ))}
                    <hr />
                </>
            )}
            {listData.data?.length > 0 && (
                <>
                    {listData.data?.[2]?.products.map((item) => (
                        <div key={item.id}>
                            {item.title} - {item.brand}
                        </div>
                    ))}
                    <hr />
                </>
            )}
            {listData.error && <h3>Error: {listData.error}</h3>}
        </div>
    );
};

export default App;
