import { useQuery } from "@tanstack/react-query";
import { getPageData } from "../services/products";

const Pagination = ({ pageData }) => {
    const { page, setPage } = pageData;

    const { data, isPending, isError, error } = useQuery({
        queryKey: ["products", page],
        queryFn: () => getPageData(page),
        staleTime: 60 * 1000,
    });

    return (
        <div>
            {isPending && <div>Loading... </div>}

            {isError && <div>Error: {error.message}</div>}

            {data && (
                <>
                    <button
                        onClick={() =>
                            setPage((prev) => (prev > 0 ? prev - 1 : prev))
                        }
                        disabled={page === 1}
                    >
                        {"<<"}
                    </button>
                    <span>
                        {" "}
                        - {page}/{Math.ceil(data.total / 10)} -{" "}
                    </span>
                    <button
                        disabled={Math.ceil(data.total / 10) === page}
                        onClick={() => setPage((prev) => prev + 1)}
                    >
                        {">>"}
                    </button>
                </>
            )}
        </div>
    );
};

export default Pagination;
