import { useEffect, useRef, useState } from "react";

const URLS = {
    get: "https://dummyjson.com/posts?limit=5",
    post: "https://dummyjson.com/posts/add",
    patch: "https://dummyjson.com/posts/1",
    delete: "https://dummyjson.com/posts/2",
};

const App4 = () => {
    const [input, setInput] = useState("");
    const [gatCounter, setGetCounter] = useState(0);
    const [listData, setListData] = useState({
        data: [],
        error: null,
        loading: true,
    });

    const controllerRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();

        controllerRef.current = controller;

        const controllerTimer = AbortSignal.timeout(2000);

        const combinedController = AbortSignal.any([
            controller.signal,
            controllerTimer,
        ]);

        const getData = async () => {
            setListData((prevState) => {
                return {
                    ...prevState,
                    loading: true,
                    error: null,
                };
            });

            try {
                const req = await fetch(URLS.get, {
                    signal: combinedController,
                });

                if (!req.ok) {
                    throw new Error(`http error status ${req.status}`);
                }

                if (controllerRef.current !== controller) {
                    return;
                }

                const data = await req.json();

                if (controllerRef.current !== controller) {
                    return;
                }

                console.log("DATA >> ", data.posts);

                setListData((prevState) => {
                    return {
                        ...prevState,
                        data: data.posts,
                    };
                });
            } catch (error) {
                if (controllerRef.current !== controller) {
                    return;
                }

                if (controllerRef.current.aborted) {
                    console.error("ABORTED");
                }

                setListData((prevState) => {
                    return {
                        ...prevState,
                        error: error.message,
                    };
                });
            } finally {
                if (controllerRef.current === controller) {
                    controllerRef.current = null;

                    setListData((prevState) => {
                        return {
                            ...prevState,
                            loading: false,
                        };
                    });
                }
            }
        };

        getData();

        return () => {
            controller.abort();
        };
    }, [gatCounter]);

    const abortReq = () => {
        console.log("ABORT CLICK");
        controllerRef.current?.abort();
    };

    const deleteItem = async (id) => {
        console.log("DELETE BTN", id);
    };

    const postReq = async () => {
        console.log("POST BTN", input);
    };

    return (
        <div>
            <input
                value={input}
                onChange={(e) => setInput(() => e.target.value)}
                type="text"
            />

            <button onClick={postReq}>Post</button>

            <div>
                <button
                    disabled={listData.data.length === 0 || listData.loading}
                    onClick={() => setGetCounter((prevState) => prevState + 1)}
                >
                    Get Data Again
                </button>

                <button onClick={abortReq} disabled={!listData.loading}>
                    Abort
                </button>
            </div>

            <br />

            {listData.loading && <h3>Loading...</h3>}
            {listData.error && <h3>Error: {listData.error}</h3>}
            {listData.data.length > 0 &&
                listData.data.map((post, index) => (
                    <div key={post.id}>
                        {index}. {post.title}{" "}
                        <button onClick={() => deleteItem(post.id)}>
                            Delete
                        </button>
                    </div>
                ))}
        </div>
    );
};

export default App4;
