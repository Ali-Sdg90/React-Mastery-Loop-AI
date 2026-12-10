import CartSummary from "./components/CartSummary";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import CartProvider from "./context/CartProvider";

const App = () => {
    return (
        <CartProvider>
            <Header />
            <CartSummary />
            <ProductList />
        </CartProvider>
    );
};

export default App;
