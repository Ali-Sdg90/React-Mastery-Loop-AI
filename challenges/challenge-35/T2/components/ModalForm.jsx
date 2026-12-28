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
