import { useCallback, useMemo, useState } from "react";
import Child from "./Child";

const PRODUCTS = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 30 },
    { id: 3, name: "Keyboard", price: 80 },
    { id: 4, name: "Monitor", price: 350 },
    { id: 5, name: "Headphone", price: 150 },
];

const Parent = () => {
    const [userName, setUserName] = useState("");
    const [search, setSearch] = useState("");
    const [products, setProducts] = useState(PRODUCTS);

    const deleteItem = useCallback((id) => {
        setProducts((prev) => prev.filter((item) => item.id !== id));
    }, []);

    console.log("PARENT");

    const searchedProducts = useMemo(() => {
        return products.filter((product) =>
            product.name
                .toLocaleLowerCase()
                .includes(search.toLocaleLowerCase()),
        );
    }, [products, search]);

    const totalPrice = useMemo(() => {
        let total = 0;

        searchedProducts.forEach((product) => {
            total += product.price;
        });

        return total;
    }, [searchedProducts]);

    return (
        <div>
            <div className="top-section">
                <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="username"
                />

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="search"
                />

                <h4>Total Price: ${totalPrice}</h4>
            </div>

            <Child
                className="btm-section"
                products={searchedProducts}
                deleteItem={deleteItem}
            />
        </div>
    );
};

export default Parent;
