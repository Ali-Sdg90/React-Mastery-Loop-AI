export const getPageData = async (page) => {
    const response = await fetch(
        `https://dummyjson.com/products?limit=10&skip=${(page - 1) * 10}`,
    );

    if (!response.ok) {
        console.error("Error while getting getPageData", response);

        throw new Error(`Error while getting getPageData ${response.status}`);
    }

    const data = await response.json();

    console.log("data >>", data);

    return data;
};
