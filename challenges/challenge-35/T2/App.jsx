import { useState } from "react";
import Products from "./components/Products";
import Pagination from "./components/Pagination";
import Search from "./components/Search";
import Modal from "./components/Modal";

const App = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState({
        isOpen: false,
        openFor: null,
    });

    return (
        <div>
            <Search search={search} setSearch={setSearch} setPage={setPage} />

            <br />

            <Products
                page={page}
                search={search}
                setIsModalOpen={setIsModalOpen}
            />

            <br />

            <Pagination page={page} setPage={setPage} search={search} />

            {isModalOpen.isOpen && (
                <Modal
                    id={isModalOpen.openFor}
                    setIsModalOpen={setIsModalOpen}
                />
            )}
        </div>
    );
};

export default App;
