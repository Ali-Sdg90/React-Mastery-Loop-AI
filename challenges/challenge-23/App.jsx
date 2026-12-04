import { useEffect } from "react";
import { useApi } from "./useApi";

const URL = "https://dummyjson.com/posts?limit=5";

const App = () => {
    const { data, loading, error, execute, abort } = useApi();

    useEffect(() => {
        execute(URL);
    }, [execute]);

    return (
        <div>
            <button onClick={() => execute(URL)}>Refresh</button>

            <button onClick={abort}>Cancel</button>

            {loading && <h3>Loading...</h3>}
            {error && <h3>Error: {error}</h3>}

            {data?.posts.map((post) => (
                <div key={post.id}>{post.title}</div>
            ))}
        </div>
    );
};

export default App;
