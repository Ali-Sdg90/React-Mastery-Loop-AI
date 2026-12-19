import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Products from "./components/products/Products";
import ProductsCount from "./components/products/ProductsCount";
import { useContext, useState } from "react";
import { ProductContext } from "./context/ProductContext.jsx";

const queryClient = new QueryClient();

const App = () => {
    const [showTotal, setShowTotal] = useState(true);

    const { setShowImgs } = useContext(ProductContext);

    return (
        <QueryClientProvider client={queryClient}>
            <button onClick={() => setShowImgs((prev) => !prev)}>
                Toggle Show Img
            </button>

            <Products />

            <button onClick={() => setShowTotal((prev) => !prev)}>
                Toggle Total
            </button>

            {showTotal && <ProductsCount />}
        </QueryClientProvider>
    );
};

export default App;
