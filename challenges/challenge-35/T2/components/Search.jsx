const Search = ({ search, setSearch, setPage }) => {
    return (
        <form>
            <label>
                Search:
                <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                />
            </label>
        </form>
    );
};

export default Search;
