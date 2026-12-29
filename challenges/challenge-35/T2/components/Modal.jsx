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
        // placeholderData: 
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
