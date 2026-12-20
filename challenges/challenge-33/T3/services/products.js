export const getProducts = async () => {
    const request = await fetch("https://dummyjson.com/products");

    if (!request.ok) {
        console.error(request);

        throw new Error(`Error in getProducts with ${request.status}`);
    }

    const data = await request.json();

    console.log("Data >>", data);

    return data;
};

export const postProduct = async (body) => {
    const request = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!request.ok) {
        console.error(request);

        throw new Error(`Error in postProduct with ${request.status}`);
    }

    const data = await request.json();

    console.log("Post >>", data);

    return data;
};
