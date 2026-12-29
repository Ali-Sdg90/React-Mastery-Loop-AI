import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";


const queryClient = new QueryClient();

const main = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    );
};

export default main;
