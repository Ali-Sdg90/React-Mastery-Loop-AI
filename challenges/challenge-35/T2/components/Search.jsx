import DebouncedInput from "../utils/DebouncedInput";

const Search = ({ search, setSearch, setPage }) => {
    return (
        <form>
            <label>
                Search:
                <DebouncedInput
                    type="text"
                    defaultValue={search}
                    delay={500}
                    onChange={(value) => {
                        setSearch(value.trim());
                        setPage(1);
                    }}
                />
            </label>
        </form>
    );
};

export default Search;
