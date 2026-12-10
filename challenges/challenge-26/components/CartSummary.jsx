import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartSummary = () => {
    const { products, setProducts } = useContext(CartContext);

    const ItemsKeys = [];

    products.forEach((item) => {
        if (!ItemsKeys.includes(item.name)) {
            ItemsKeys.push(item.name);
        }
    });

    const sortedItems = ItemsKeys.map((itemType) => {
        let itemCounter = 0;

        products.forEach((item) => {
            if (item.name === itemType) {
                itemCounter++;
            }
        });

        return { id: crypto.randomUUID(), count: itemCounter, name: itemType };
    });

    return (
        <div>
            <div>
                <button onClick={() => setProducts([])}>Clear All</button>
            </div>

            {sortedItems.length > 0 ? (
                sortedItems.map((product, index) => (
                    <div key={product.id}>
                        {index}. {product.name} x{product.count}
                    </div>
                ))
            ) : (
                <div>No Data</div>
            )}
        </div>
    );
};

export default CartSummary;
