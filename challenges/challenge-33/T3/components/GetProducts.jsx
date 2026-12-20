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
