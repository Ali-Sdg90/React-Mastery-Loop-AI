export const getProducts = async ({ signal }) => {
    const timeOut = AbortSignal.timeout(10_000);

    const combinedController = AbortSignal.any([timeOut, signal]);

    const request = await fetch("https://dummyjson.com/products?limit=10", {
        signal: combinedController,
    });

    if (!request.ok) {
        throw new Error(`getProduct error ${request.status}`);
    }

    const data = await request.json();

    console.log(data);

    return data;
};
