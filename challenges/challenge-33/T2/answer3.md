## `App.jsx`

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Products from "./components/products/Products";
import ProductsCount from "./ProductsCount";

const queryClient = new QueryClient();

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <Products />

            <ProductsCount />
        </QueryClientProvider>
    );
};

export default App;
```

## `components/products/Products.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getProducts } from "../../services/products";

import style from "./Products.module.scss";

const Products = () => {
    const { data, isFetching, isPending, isError, error } = useQuery({
        queryKey: ["products"],
        queryFn: () => getProducts(),
        staleTime: 30,
        gcTime: 120,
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
                        <div key={product.id}>
                            <img
                                className={style.productImg}
                                src={product.thumbnail}
                                alt={`Image for ${product.title}`}
                            />
                            <div>{product.title}</div>
                        </div>
                    ))}
                </>
            )}
        </>
    );
};

export default Products;
```

## `components/products/Products.module.scss`

```scss
.productImg {
    width: 90px;
    height: 90px;
    border: 2px solid black;
    border-radius: 6px;
}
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

            {isError && !data && <div>Problem yes we have!</div>}

            {data && (
                <>
                    <div>TOTAL: {data.total}</div>
                    {isError && <div>Update get recked!</div>}
                </>
            )}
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
