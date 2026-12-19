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
