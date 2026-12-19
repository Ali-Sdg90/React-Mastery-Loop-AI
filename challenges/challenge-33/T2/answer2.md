## `App.jsx`

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Products from "./Products";
import ProductsCount from "./ProductsCount";

const queryClient = new QueryClient();

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <Products />

            <ProductsCount/>
        </QueryClientProvider>
    );
};

export default App;
```

## `Products.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getProducts } from "./services/products";

const Products = () => {
    const { data, isFetching, isPending, isError, error } = useQuery({
        queryKey: ["products"],
        queryFn: () => getProducts(),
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

                    {data?.products.map((product) => (
                        <div key={product.id}>{product.title}</div>
                    ))}
                </>
            )}
        </>
    );
};

export default Products;
```

## `ProductsCount.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "./services/products";

const ProductsCount = () => {
    const { data, isPending, isError } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts,
    });

    return (
        <>
            {isPending && <div>Getting Data...</div>}

            {isError && <div>Problem yes we have!</div>}

            {data && <div>TOTAL: {data.total}</div>}
        </>
    );
};

export default ProductsCount;
```

## `services/products.js`

```js
export const getProducts = async () => {
    const request = await fetch("https://dummyjson.com/products?limit=10");

    if (!request.ok) {
        throw new Error(`getProduct error ${request.status}`);
    }

    const data = await request.json();

    console.log(data);

    return data;
};
```
