import { useState } from "react";
import { ProductContext } from "./ProductContext.jsx";

const ProductProvider = ({ children }) => {
    const [showImgs, setShowImgs] = useState(true);

    return (
        <ProductContext.Provider value={{ showImgs, setShowImgs }}>
            {children}
        </ProductContext.Provider>
    );
};

export default ProductProvider;
