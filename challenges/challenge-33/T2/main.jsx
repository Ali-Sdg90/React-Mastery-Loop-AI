import App from "./App";
import ProductProvider from "./context/ProductProvider";

const main = () => {
    return (
        <ProductProvider>
            <App />
        </ProductProvider>
    );
};

export default main;
