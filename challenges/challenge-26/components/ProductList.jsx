import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const initialData = [
    { id: 1, name: "Keyboard", price: 80 },
    { id: 2, name: "Mouse", price: 40 },
    { id: 3, name: "Monitor", price: 250 },
];

const ProductList = () => {
    const { setProducts } = useContext(CartContext);

    return (
        <div>
            {initialData.map((data) => (
                <div key={data.id}>
                    <span>
                        {data.name} - {data.price}
                    </span>

                    <button
                        onClick={() =>
                            setProducts((prev) => {
                                const newProduct = {
                                    id: crypto.randomUUID(),
                                    name: data.name,
                                    price: data.price,
                                };
                                return [...prev, newProduct];
                            })
                        }
                    >
                        Add To Cart
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
