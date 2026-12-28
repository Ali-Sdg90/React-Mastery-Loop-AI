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
