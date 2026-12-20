## `App.jsx`

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ShowItems from "./components/ShowItems";
import Pagination from "./components/Pagination";
import { useState } from "react";

const queryClient = new QueryClient();

const App = () => {
    const [page, setPage] = useState(1);

    return (
        <QueryClientProvider client={queryClient}>
            <ShowItems page={page} />
            <br />
            <Pagination pageData={{ page, setPage }} />
        </QueryClientProvider>
    );
};

export default App;
```

## `components/Pagination.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { getPageData } from "../services/products";

const Pagination = ({ pageData }) => {
    const { page, setPage } = pageData;

    const { data, isPending, isError, error } = useQuery({
        queryKey: ["products", page],
        queryFn: () => getPageData(page),
    });

    return (
        <div>
            {isPending && <div>Loading... </div>}

            {isError && <div>Error: {error.message}</div>}

            {data && (
                <>
                    <button
                        onClick={() =>
                            setPage((prev) => (prev > 0 ? prev - 1 : prev))
                        }
                        disabled={page === 1}
                    >
                        {"<<"}
                    </button>
                    <span>
                        {" "}
                        - {page}/{Math.ceil(data.total / 10)} -{" "}
                    </span>
                    <button
                        disabled={Math.ceil(data.total / 10) === page}
                        onClick={() => setPage((prev) => prev + 1)}
                    >
                        {">>"}
                    </button>
                </>
            )}
        </div>
    );
};

export default Pagination;
```

## `components/ShowItems.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { getPageData } from "../services/products";

const ShowItems = ({ page }) => {
    const { data, isFetching, isPending, isError, error } = useQuery({
        queryKey: ["products", page],
        queryFn: ()=> getPageData(page),
    });

    return (
        <div>
            {isPending && <div>Getting Data...</div>}

            {isError && !data && <div>Error: {error.message}</div>}

            {data && (
                <>
                    {isFetching && <div>Updating...</div>}

                    {data.products.map((product) => (
                        <div key={product.id}>{product.title}</div>
                    ))}
                </>
            )}
        </div>
    );
};

export default ShowItems;
```

## `services/products.js`

```js
export const getPageData = async (page) => {
    const response = await fetch(
        `https://dummyjson.com/products?limit=10&skip=${page * 10}`,
    );

    if (!response.ok) {
        console.error("Error while getting getPageData", response);

        throw new Error(`Error while getting getPageData ${response.status}`);
    }

    const data = await response.json();

    console.log("data >>", data);

    return data;
};
```
