import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import GetProducts from "./components/GetProducts";
import AddProduct from "./components/AddProduct";

const queryClient = new QueryClient();

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <GetProducts />

            <AddProduct />
        </QueryClientProvider>
    );
};

export default App;
