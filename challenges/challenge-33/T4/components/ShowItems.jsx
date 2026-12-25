import { useQuery } from "@tanstack/react-query";
import { getPageData } from "../services/products";

const ShowItems = ({ page }) => {
    const { data, isFetching, isPending, isError, error } = useQuery({
        queryKey: ["products", page],
        queryFn: () => getPageData(page),
        staleTime: 60 * 1000,
        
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
