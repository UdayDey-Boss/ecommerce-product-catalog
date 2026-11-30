import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  FaChevronDown,
  FaShoppingCart,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";
import SearchBar from "./SearchBar";

function Header() {
  const token = localStorage.getItem("user_token");
  const userName = localStorage.getItem("user_name");

  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  let search = searchParams.get("search");
  if (search === null) {
    search = "";
  }

  function changeSearch(newSearch) {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("search", newSearch);
    navigate("/shop?" + newParams.toString());
  }

  function handleLogout() {
    localStorage.removeItem("user_token");
    localStorage.removeItem("user_name");
    alert("Logged out successfully!");
    window.location.reload();
  }

  function openMenu() {
    setMenuOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleMenu() {
    if (menuOpen === true) {
      setMenuOpen(false);
    } else {
      setMenuOpen(true);
    }
  }

  let userArea;

  if (token === null) {
    userArea = (
      <Link
        to="/login"
        className="flex items-center gap-2 rounded border border-white px-3 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-orange-500"
      >
        <FaUser />
        <span className="hidden sm:block">Login</span>
      </Link>
    );
  } else {
    userArea = (
      <div className="flex items-center gap-3">
        <span className="hidden text-sm font-semibold text-white sm:block">
          Hi, {userName}
        </span>
        <button
          onClick={function () {
            handleLogout();
          }}
          className="flex h-10 w-10 items-center justify-center rounded border border-white text-white transition hover:bg-white hover:text-orange-500"
        >
          <FaSignOutAlt />
        </button>
      </div>
    );
  }

  let dropdown = null;

  if (menuOpen === true) {
    dropdown = (
      <div className="absolute left-0 top-full z-50 w-56 pt-1">
        <div className="overflow-hidden rounded border border-gray-200 bg-white shadow-xl">
          <Link
            to="/shop"
            onClick={function () {
              closeMenu();
            }}
            className="block border-b border-gray-100 px-4 py-3 text-sm font-bold text-orange-600 hover:bg-orange-50"
          >
            All Products
          </Link>
          <Link
            to="/shop?category=electronics"
            onClick={function () {
              closeMenu();
            }}
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600"
          >
            Electronics
          </Link>
          <Link
            to="/shop?category=jewelery"
            onClick={function () {
              closeMenu();
            }}
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600"
          >
            Jewelery
          </Link>
          <Link
            to="/shop?category=men's clothing"
            onClick={function () {
              closeMenu();
            }}
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600"
          >
            Men's Clothing
          </Link>
          <Link
            to="/shop?category=women's clothing"
            onClick={function () {
              closeMenu();
            }}
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600"
          >
            Women's Clothing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <div className="bg-orange-500">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:gap-8 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-white text-lg font-black text-orange-500">
              S
            </div>
            <span className="hidden text-xl font-extrabold text-white sm:block">
              Shop Catalog
            </span>
          </Link>

          <div className="flex-1">
            <SearchBar
              key={search}
              search={search}
              onSearchChange={changeSearch}
            />
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {userArea}
            <Link
              to="/cart"
              className="flex h-10 w-10 items-center justify-center rounded border border-white text-lg text-white transition hover:bg-white hover:text-orange-500"
            >
              <FaShoppingCart />
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-2 text-sm font-semibold text-gray-700 sm:px-6 lg:px-8">
          <div
            className="relative"
            onMouseEnter={function () {
              openMenu();
            }}
            onMouseLeave={function () {
              closeMenu();
            }}
          >
            <button
              onClick={function () {
                toggleMenu();
              }}
              className="flex items-center gap-2 text-gray-800 hover:text-orange-500"
            >
              Categories
              <FaChevronDown className="text-xs" />
            </button>
            {dropdown}
          </div>

          <Link to="/" className="hover:text-orange-500">
            Home
          </Link>
          <Link to="/shop" className="hover:text-orange-500">
            Shop
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
