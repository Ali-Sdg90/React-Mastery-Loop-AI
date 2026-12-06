import { useCallback, useMemo, useState } from "react";
import ProductItem from "./ProductItem";
import ItemAdder from "./ItemAdder";
import TotalPrice from "./TotalPrice";

const initialProducts = [
    { id: 1, name: "Keyboard", price: 80 },
    { id: 2, name: "Mouse", price: 40 },
    { id: 3, name: "Monitor", price: 250 },
    { id: 4, name: "Monitor2", price: 350 },
    { id: 5, name: "Monitor3", price: 450 },
];

const App = () => {
    const [items, setItems] = useState(initialProducts);

    const deleteItem = useCallback((id) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    }, []);

    let totalPrice = useMemo(() => {
        let price = 0;

        items.forEach((item) => (price += item.price));

        return price;
    }, [items]);

    console.log("PARENT");

    return (
        <div style={{ gap: "20px", display: "grid" }}>
            <div style={{ gap: "5px", display: "grid" }}>
                {items.map((item) => (
                    <ProductItem
                        key={item.id}
                        data={item}
                        deleteItem={deleteItem}
                    />
                ))}
            </div>

            <TotalPrice totalPrice={totalPrice} />

            <ItemAdder />
        </div>
    );
};

export default App;
