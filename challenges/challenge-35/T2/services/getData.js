export const getData = async (query, page, signal) => {
    const timeOut = AbortSignal.timeout(2_000);
    const combinedSignal = AbortSignal.any([timeOut, signal]);

    const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(query.trim())}&limit=10&skip=${(page - 1) * 10}`,
        {
            signal: combinedSignal,
        },
    );

    if (!response.ok) {
        throw new Error(`Error with status ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    return data;
};

export const getItem = async (id, signal) => {
    const timeOut = AbortSignal.timeout(2_000);
    const combinedSignal = AbortSignal.any([timeOut, signal]);

    const response = await fetch(`https://dummyjson.com/products/${id}`, {
        signal: combinedSignal,
    });

    if (!response.ok) {
        throw new Error(`Error with status ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    return data;
};

export const patchItem = async (body, signal, id) => {
    const timeOut = AbortSignal.timeout(2_000);
    const combinedSignal = AbortSignal.any([timeOut, signal]);

    const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: combinedSignal,
    });

    if (!response.ok) {
        throw new Error(`Error with status ${response.status}`);
    }

    if (response.status === 204) {
        console.log("hi");
        return null;
    }

    const data = await response.json();

    console.log(data);

    return data;
};
