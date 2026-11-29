import { useEffect, useRef, useState } from "react";

const API_URL = "https://dummyjson.com/posts?limit=5&delay=5000";

export default function RequestLab() {
    const [posts, setPosts] = useState([]);
    const [status, setStatus] = useState("loading");
    const [error, setError] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);

    const controllerRef = useRef(null);

    useEffect(() => {
        // Create a controller for this request
        const controller = new AbortController();
        controllerRef.current = controller;

        // Automatically cancel after 8 seconds
        const timeoutSignal = AbortSignal.timeout(8000);

        // Cancel when either signal is aborted
        const signal = AbortSignal.any([controller.signal, timeoutSignal]);

        const loadPosts = async () => {
            try {
                const response = await fetch(API_URL, {
                    signal,
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const data = await response.json();

                // Ignore results from an outdated request
                if (controllerRef.current !== controller) return;

                setPosts(data.posts);
                setStatus("success");
            } catch (error) {
                // Ignore errors from an outdated request
                if (controllerRef.current !== controller) return;

                if (controller.signal.aborted) {
                    setStatus("canceled");
                } else if (signal.reason?.name === "TimeoutError") {
                    setError("Request timed out");
                    setStatus("error");
                } else {
                    setError(error.message);
                    setStatus("error");
                }
            } finally {
                if (controllerRef.current === controller) {
                    controllerRef.current = null;
                }
            }
        };

        loadPosts();

        // Cancel this request when the effect is cleaned up
        return () => {
            controller.abort();

            if (controllerRef.current === controller) {
                controllerRef.current = null;
            }
        };
    }, [reloadKey]);

    const reloadPosts = () => {
        setStatus("loading");
        setError(null);
        setReloadKey((prev) => prev + 1);
    };

    const cancelRequest = () => {
        controllerRef.current?.abort();
    };

    return (
        <main>
            <h1>Request Control Lab</h1>

            <button onClick={reloadPosts} disabled={status === "loading"}>
                Load Posts
            </button>

            <button onClick={cancelRequest} disabled={status !== "loading"}>
                Cancel Request
            </button>

            <p>Status: {status}</p>

            {error && <p>Error: {error}</p>}

            {posts.length > 0 &&
                posts.map((post) => (
                    <div key={post.id}>
                        <h3>{post.title}</h3>
                    </div>
                ))}
        </main>
    );
}
