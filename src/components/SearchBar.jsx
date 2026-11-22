import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";

function SearchBar(props) {
  const currentSearch = props.search;
  const onSearchChange = props.onSearchChange;

  const [searchInput, setSearchInput] = useState(currentSearch);

  const debouncedSearch = useDebounce(searchInput, 500);

  useEffect(
    function () {
      if (debouncedSearch !== currentSearch) {
        onSearchChange(debouncedSearch);
      }
    },
    [debouncedSearch, currentSearch, onSearchChange],
  );

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Search Products
      </label>
      <input
        type="text"
        value={searchInput}
        onChange={function (e) {
          setSearchInput(e.target.value);
        }}
        placeholder="Search by product title..."
        className="w-full border border-gray-300 p-3 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />
    </div>
  );
}

export default SearchBar;
