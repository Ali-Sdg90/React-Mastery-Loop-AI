import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ShowItems from "./components/ShowItems";
import Pagination from "./components/Pagination";
import { useState } from "react";

const queryClient = new QueryClient();

const App = () => {
    const [page, setPage] = useState(1);

    return (
        <QueryClientProvider client={queryClient}>
            <ShowItems page={page} />
            <br />
            <Pagination pageData={{ page, setPage }} />
        </QueryClientProvider>
    );
};

export default App;
