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
