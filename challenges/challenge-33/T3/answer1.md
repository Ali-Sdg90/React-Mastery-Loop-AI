## `App.jsx`

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import GetProducts from "./components/GetProducts";
import AddProduct from "./components/AddProduct";

const queryClient = new QueryClient();

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <GetProducts />

            <AddProduct />
        </QueryClientProvider>
    );
};

export default App;
```

## `components/AddProduct.jsx`

```jsx
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postProduct } from "../services/products";

const AddProduct = () => {
    const queryClient = useQueryClient();

    const { data, isPending, isFetching, isError, error, mutate } = useMutation(
        {
            mutationFn: postProduct,

            onSuccess: () =>
                queryClient.invalidateQueries({ queryKey: ["products"] }),
        },
    );

    return (
        <div>
            <button
                disabled={isFetching}
                onClick={() =>
                    mutate({
                        title: "Mechanical Keyboard",
                        price: 120,
                    })
                }
            >
                Add Item
            </button>

            {isPending && <div>Adding...</div>}

            {isError && !data && <div>Error: {error.message}</div>}

            {data && <div>item Added: {data.title}</div>}
        </div>
    );
};

export default AddProduct;
```

## `components/GetProducts.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/products";

const GetProducts = () => {
    const { data, isPending, isFetching, isError, error } = useQuery({
        queryKey: ["products"],

        queryFn: getProducts,
    });

    return (
        <div>
            {isPending && <div>Loading Data...</div>}

            {isError && !data && <div>Error: {error.message}</div>}

            {data && (
                <>
                    {isFetching && <div>Updating...</div>}

                    {data?.products.map((product) => (
                        <div key={product.id}>{product.title}</div>
                    ))}
                </>
            )}
        </div>
    );
};

export default GetProducts;
```

## `services/products.js`

```js
export const getProducts = async () => {
    const request = await fetch("https://dummyjson.com/products");

    if (!request.ok) {
        console.error(request);

        throw new Error(`Error in getProducts with ${request.status}`);
    }

    const data = await request.json();

    console.log("Data >>", data);

    return data;
};

export const postProduct = async (body) => {
    const request = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!request.ok) {
        console.error(request);

        throw new Error(`Error in getProducts with ${request.status}`);
    }

    const data = await request.json();

    console.log("Post >>", data);

    return data;
};
```
