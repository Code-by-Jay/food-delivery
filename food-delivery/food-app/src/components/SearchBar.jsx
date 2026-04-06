const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="🔍Search restaurant..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ padding: "10px", margin: "10px", width: "200px" }}
    />
  );
};

export default SearchBar;