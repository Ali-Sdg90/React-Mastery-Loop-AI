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
