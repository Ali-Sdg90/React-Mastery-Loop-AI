## `App.jsx`

```jsx
import { useState } from "react";
import Products from "./components/Products";
import Pagination from "./components/Pagination";
import Search from "./components/Search";
import Modal from "./components/Modal";

const App = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState({
        isOpen: false,
        openFor: null,
    });

    return (
        <div>
            <Search search={search} setSearch={setSearch} setPage={setPage} />

            <br />

            <Products
                page={page}
                search={search}
                setIsModalOpen={setIsModalOpen}
            />

            <br />

            <Pagination page={page} setPage={setPage} search={search} />

            {isModalOpen.isOpen && (
                <Modal
                    id={isModalOpen.openFor}
                    setIsModalOpen={setIsModalOpen}
                />
            )}
        </div>
    );
};

export default App;
```

## `components/Modal.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { getItem } from "../services/getData";
import style from "./Modal.module.scss";
import ModalForm from "./ModalForm";

const Modal = ({ id, setIsModalOpen }) => {
    const { data, error, isError, isPending, isFetching, refetch } = useQuery({
        queryKey: ["product", id],
        queryFn: ({ signal }) => getItem(id, signal),
        gcTime: 1000 * 5 * 60,
        staleTime: 1000 * 60,
    });

    return (
        <div className={style.container}>
            <button
                onClick={() =>
                    setIsModalOpen({
                        isOpen: false,
                        openFor: null,
                    })
                }
            >
                Close Modal
            </button>

            {isPending && <div>Loading...</div>}

            {isError && !data && <div>Error while getting data</div>}

            {data && (
                <>
                    {isError && (
                        <div>Error while reloading: {error.message}</div>
                    )}

                    {isFetching && <div>Updating...</div>}

                    <h2>{data.title}</h2>
                    <img src={data.images[0]} alt={data.title + "image"} />
                    <div>{data.description}</div>
                    <br />

                    <div>
                        Tags:{" "}
                        {data.tags.map((tag) => (
                            <span key={tag}>{tag} </span>
                        ))}
                    </div>
                    <div>Rating: {data.rating}</div>

                    <ModalForm data={data} />
                </>
            )}

            {isError && <button onClick={refetch}>Try Again</button>}
        </div>
    );
};

export default Modal;
```

## `components/Modal.module.scss`

```scss
.container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.543);
    width: 90vw;
    height: 90vh;
    background-color: rgb(0, 0, 38);
    padding: 40px;

    img {
        width: 200px;
        height: 200px;
    }

    form {
        display: grid;
        width: 30%;
        border: 1px solid rgba(255, 255, 255, 0.543);
        padding: 8px;
        margin-top: 20px;
        gap: 5px;
        border-radius: 4px;

        label {
            width: 100%;
            display: flex;
            gap: 5px;

            input {
                width: 100%;
            }
        }
    }
}
```

## `components/ModalForm.jsx`

```jsx
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { patchItem } from "../services/getData";

const ModalForm = ({ data }) => {
    const [inputErr, setInputErr] = useState(null);
    const [formData, setFormData] = useState({
        price: data.price,
        stock: data.stock,
    });

    const queryClient = useQueryClient();

    const {
        data: postData,
        isPending,
        isError,
        error,
        mutate,
    } = useMutation({
        mutationFn: ({ signal, body }) => patchItem(body, signal, data.id),

        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: ["products"],
            }),
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => {
            return { ...prev, [name]: value };
        });
    };

    const submitHandler = (e) => {
        e.preventDefault();

        const controller = new AbortController();

        if (
            Object.values(formData).some((value) => !String(value ?? "").trim())
        ) {
            setInputErr("Fill inputs");
            return;
        }
        setInputErr(null);

        console.log("submitHandler");

        mutate({
            body: {
                price: +formData.price,
                stock: +formData.stock,
            },
            signal: controller.signal,
        });
    };

    return (
        <div>
            <form onSubmit={submitHandler}>
                <div>Update data:</div>

                {inputErr && (
                    <div style={{ color: "red" }}>Error: {inputErr}</div>
                )}

                <label>
                    Price:
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        // required
                    />
                </label>
                <label>
                    Stock:
                    <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        // required
                    />
                </label>
                <button type="submit" disabled={isPending}>
                    {isPending ? "Adding" : "Submit"}
                </button>
            </form>

            {isPending && <div>Adding...</div>}
            {isError && <div>Error while adding: {error.message} </div>}
            {postData && (
                <>
                    <div>Item Successfully Added!</div>
                    {console.log("postData >>", postData)}
                </>
            )}
        </div>
    );
};

export default ModalForm;
```

## `components/Pagination.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { getData } from "../services/getData";

const Pagination = ({ page, setPage, search }) => {
    const { data, isPending, isError, error, refetch } = useQuery({
        queryKey: ["products", page, search],
        queryFn: ({ signal }) => getData(search, page, signal),
        gcTime: 1000 * 5 * 60,
        staleTime: 1000 * 60,
    });

    return (
        <div>
            {isPending && <div>Loading...</div>}

            {isError && !data && <div>Error while getting data</div>}

            {data && (
                <>
                    {isError && (
                        <div>Error while reloading: {error.message}</div>
                    )}

                    <div>
                        <button
                            disabled={page === 1}
                            onClick={() => setPage((prev) => prev - 1)}
                        >
                            {"<<"}
                        </button>

                        <span>{page}</span>

                        <button
                            disabled={page >= Math.ceil(data.total / 10)}
                            onClick={() => setPage((prev) => prev + 1)}
                        >
                            {">>"}
                        </button>
                    </div>

                    <div>Total Page: {Math.ceil(data.total / 10)}</div>
                </>
            )}

            {isError && <button onClick={refetch}>Try Again</button>}
        </div>
    );
};

export default Pagination;
```

## `components/Products.jsx`

```jsx
import { useQuery } from "@tanstack/react-query";
import { getData } from "../services/getData";

import style from "./Products.module.scss";

const Products = ({ page, search, setIsModalOpen }) => {
    const { data, error, isError, isPending, isFetching, refetch } = useQuery({
        queryKey: ["products", page, search],
        queryFn: ({ signal }) => getData(search, page, signal),
        gcTime: 1000 * 5 * 60,
        staleTime: 1000 * 20,
    });

    const clickHandler = (id) => {
        console.log("CLICK ON", id);

        setIsModalOpen({
            isOpen: true,
            openFor: id,
        });
    };

    return (
        <div>
            <button disabled={isPending} onClick={() => refetch()}>
                Refresh
            </button>

            {isPending && <div>Loading...</div>}

            {isError && !data && <div>Error while getting data</div>}

            {data && (
                <>
                    {isError && (
                        <div>Error while reloading: {error.message}</div>
                    )}

                    {isFetching && <div>Updating...</div>}

                    <div className={style.parent}>
                        {data?.products.map((item) => (
                            <div
                                key={item.id}
                                className={style.cardItem}
                                onClick={() => clickHandler(item.id)}
                            >
                                <img src={item.images[0]} alt={item.title} />
                                <div className={style.title}>{item.title}</div>
                                <div>Price: {item.price}$</div>
                                <div>stock: {item.stock}</div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {isError && <button onClick={refetch}>Try Again</button>}
        </div>
    );
};

export default Products;
```

## `components/Products.module.scss`

```scss
.parent {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
    
    .cardItem {
        border: 1px solid rgba(255, 255, 255, 0.525);
        border-radius: 4px;
        padding: 10px;
        cursor: pointer;

        img {
            width: 80px;
            height: 80px;
        }

        .title{
            font-weight: 600;
            margin-bottom: 10px;
        }
    }
}

@media (width < 1000px) {
    .parent {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (width < 500px) {
    .parent {
        grid-template-columns: repeat(1, 1fr);
    }
}
```

## `components/Search.jsx`

```jsx
const Search = ({ search, setSearch, setPage }) => {
    return (
        <form>
            <label>
                Search:
                <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                />
            </label>
        </form>
    );
};

export default Search;
```

## `main.jsx`

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
const queryClient = new QueryClient();

const main = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    );
};

export default main;
```

## `services/getData.js`

```js
export const getData = async (query, page, signal) => {
    const timeOut = AbortSignal.timeout(2_000);
    const combinedSignal = AbortSignal.any([timeOut, signal]);

    const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(query.trim())}&limit=10&skip=${(page - 1) * 10}`,
        {
            signal: combinedSignal,
        },
    );

    if (!response.ok) {
        throw new Error(`Error with status ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    return data;
};

export const getItem = async (id, signal) => {
    const timeOut = AbortSignal.timeout(2_000);
    const combinedSignal = AbortSignal.any([timeOut, signal]);

    const response = await fetch(`https://dummyjson.com/products/${id}`, {
        signal: combinedSignal,
    });

    if (!response.ok) {
        throw new Error(`Error with status ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    return data;
};

export const patchItem = async (body, signal, id) => {
    const timeOut = AbortSignal.timeout(2_000);
    const combinedSignal = AbortSignal.any([timeOut, signal]);

    const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: combinedSignal,
    });

    if (!response.ok) {
        throw new Error(`Error with status ${response.status}`);
    }

    if (response.status === 204) {
        console.log("hi");
        return null;
    }

    const data = await response.json();

    console.log(data);

    return data;
};
```
