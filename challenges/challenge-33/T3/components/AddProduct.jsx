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
