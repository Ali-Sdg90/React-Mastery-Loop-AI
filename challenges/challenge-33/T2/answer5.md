## `App.jsx`

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Products from "./components/products/Products";
import ProductsCount from "./components/products/ProductsCount";
import { useContext, useState } from "react";
import { ProductContext } from "./context/ProductContext.jsx";

const queryClient = new QueryClient();

const App = () => {
    const [showTotal, setShowTotal] = useState(true);

    const { setShowImgs } = useContext(ProductContext);

    return (
        <QueryClientProvider client={queryClient}>
            <button onClick={() => setShowImgs((prev) => !prev)}>
                Toggle Show Img
            </button>

            <Products />

            <button onClick={() => setShowTotal((prev) => !prev)}>
                Toggle Total
            </button>

            {showTotal && <ProductsCount />}
        </QueryClientProvider>
    );
};

export default App;
```

## `components/products/Products.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { useContext, useEffect } from "react";
import { getProducts } from "../../services/products";

import style from "./Products.module.scss";
import { ProductContext } from "../../context/ProductContext.jsx";

const Products = () => {
    const { data, isFetching, isPending, isError, error, refetch } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts,
        staleTime: 30_000,
        gcTime: 120_000,
    });

    const { showImgs } = useContext(ProductContext);

    useEffect(() => {
        console.log("Data >> ", data);
    }, [data]);

    useEffect(() => {
        console.log("Error >> ", error);
    }, [error]);

    return (
        <>
            {isPending && <div>Getting Data...</div>}

            {isError && !data && (
                <div>We have a problem!!1! the problem: {error.message}</div>
            )}

            {data && (
                <>
                    <button onClick={() => refetch()} disabled={isFetching}>
                        Re-Fetch
                    </button>

                    {isFetching && <div>Updating...</div>}

                    {isError && <div>Error while updating data...</div>}

                    {data?.products.map((product) => (
                        <div key={product.id}>
                            {showImgs && (
                                <img
                                    className={style.productImg}
                                    src={product.thumbnail}
                                    alt={`Image for ${product.title}`}
                                />
                            )}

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

## `components/products/ProductsCount.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../services/products";

const ProductsCount = () => {
    const { data, isPending, isError } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts,
        staleTime: 30_000,
        gcTime: 120_000,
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

## `context/ProductContext.jsx`

```jsx
import { createContext } from "react";

export const ProductContext = createContext(null);
```

## `context/ProductProvider.jsx`

```jsx
import { useState } from "react";
import { ProductContext } from "./ProductContext.jsx";

const ProductProvider = ({ children }) => {
    const [showImgs, setShowImgs] = useState(true);

    return (
        <ProductContext.Provider value={{ showImgs, setShowImgs }}>
            {children}
        </ProductContext.Provider>
    );
};

export default ProductProvider;
```

## `main.jsx`

```jsx
import App from "./App";
import ProductProvider from "./context/ProductProvider";

const main = () => {
    return (
        <ProductProvider>
            <App />
        </ProductProvider>
    );
};

export default main;
```

## `services/products.js`

```js
export const getProducts = async ({ signal }) => {
    const timeOut = AbortSignal.timeout(10_000);

    const combinedController = AbortSignal.any([timeOut, signal]);

    const request = await fetch("https://dummyjson.com/products?limit=10", {
        signal: combinedController,
    });

    if (!request.ok) {
        throw new Error(`getProduct error ${request.status}`);
    }

    const data = await request.json();

    console.log(data);

    return data;
};
```
