## `App.jsx`

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Products from "./Products";

const App = () => {
    const queryClient = new QueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            <Products />
        </QueryClientProvider>
    );
};

export default App;
```

## `Products.jsx`

```jsx
import { useQueries } from "@tanstack/react-query";
import { useEffect } from "react";

const getProduct = async () => {
    const request = await fetch("https://dummyjson.com/products?limit=10");

    if (!request.ok) {
        throw new Error(`getProduct error ${request.status}`);
    }

    const data = await request.json();

    console.log(data);

    return data;
};

const Products = () => {
    const { data, isFetching, isPending, isError, error } = useQueries({
        queryKey: ["products"],
        queryFn: () => getProduct(),
    });

    useEffect(() => {
        console.log(":", data);
    }, [data]);

    return (
        <>
            {isPending && <div>Getting Data...</div>}

            {isError && !data && (
                <div>We have a problem!!1! the problem: {error.message}</div>
            )}

            {data && (
                <>
                    {isFetching && <div>Updating...</div>}

                    {isError && <div>Error while updating data...</div>}
                </>
            )}
        </>
    );
};

export default Products;
```
