import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FaSearch } from "react-icons/fa";
import useDebounce from "../hooks/useDebounce";
import { getProducts } from "../api/products";

function SearchBar(props) {
  const currentSearch = props.search;
  const onSearchChange = props.onSearchChange;

  const [searchInput, setSearchInput] = useState(currentSearch);

  const [prevSearch, setPrevSearch] = useState(currentSearch);

  const debouncedSearch = useDebounce(searchInput, 500);
  const [showDropdown, setShowDropdown] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const productsQuery = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (currentSearch !== prevSearch) {
    setPrevSearch(currentSearch);
    setSearchInput(currentSearch);
  }

  useEffect(
    function () {
      if (location.pathname === "/shop") {
        if (debouncedSearch !== currentSearch) {
          onSearchChange(debouncedSearch);
        }
      }
    },
    [debouncedSearch, currentSearch, onSearchChange, location.pathname],
  );

  function handleSubmit(e) {
    e.preventDefault();
    setShowDropdown(false);
    onSearchChange(searchInput);
    if (location.pathname !== "/shop") {
      navigate("/shop?search=" + searchInput);
    }
  }

  function handleSuggestionClick(title) {
    setSearchInput(title);
    setShowDropdown(false);
    onSearchChange(title);
    navigate("/shop?search=" + title);
  }

  let suggestions = [];
  if (productsQuery.isSuccess === true) {
    if (debouncedSearch !== "") {
      let allProducts = productsQuery.data;
      let lowerSearch = debouncedSearch.toLowerCase();

      let filtered = allProducts.filter(function (product) {
        return product.title.toLowerCase().includes(lowerSearch);
      });

      suggestions = filtered.slice(0, 5);
    }
  }

  let dropdownContent = null;
  if (showDropdown === true) {
    if (suggestions.length > 0) {
      dropdownContent = (
        <ul className="absolute left-0 top-full z-50 mt-1 w-full rounded border border-gray-200 bg-white shadow-lg">
          {suggestions.map(function (product) {
            return (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={function () {
                    handleSuggestionClick(product.title);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-8 w-8 object-contain"
                  />
                  <span className="line-clamp-1">{product.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      );
    }
  }

  return (
    <div className="relative w-full">
      <form
        onSubmit={function (e) {
          handleSubmit(e);
        }}
        className="flex w-full overflow-hidden rounded bg-white"
      >
        <input
          type="text"
          value={searchInput}
          onChange={function (e) {
            setSearchInput(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={function () {
            if (searchInput !== "") {
              setShowDropdown(true);
            }
          }}
          onBlur={function () {
            setTimeout(function () {
              setShowDropdown(false);
            }, 200);
          }}
          placeholder="Search in Shop Catalog"
          className="w-full px-4 py-2.5 text-sm text-gray-800 focus:outline-none"
        />
        <button
          type="submit"
          className="flex items-center bg-orange-100 px-5 text-orange-600 hover:bg-orange-200 transition-colors"
        >
          <FaSearch />
        </button>
      </form>

      {dropdownContent}
    </div>
  );
}

export default SearchBar;
