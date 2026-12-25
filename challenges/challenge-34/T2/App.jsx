import { useEffect, useState } from "react";

const App = () => {
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getDate = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch("url");

                if (!response.ok) {
                    throw new Error(`Error with status ${response.status}`);
                }

                const data = await response.json();

                setData(data);
            } catch (error) {
                console.error(error.message);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        getDate();
    }, []);

    return (
        <div>
            {loading && <div>Loading...</div>}

            {error && <div>Error: {error}</div>}

            {data.length === 0 && !loading && <div>Empty Data</div> }

            {data.length > 0 &&
                data.map((item) => <div key={item.id}>{item.title}</div>)}
        </div>
    );
};

export default App;
