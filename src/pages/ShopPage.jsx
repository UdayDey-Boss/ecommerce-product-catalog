import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FaExclamationTriangle, FaSearch } from "react-icons/fa";
import { getProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import ProductModal from "../components/ProductModal";
import FilterSidebar from "../components/FilterSidebar";

function ShopPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  let category = searchParams.get("category");
  let sort = searchParams.get("sort");
  let minPrice = searchParams.get("minPrice");
  let maxPrice = searchParams.get("maxPrice");
  let search = searchParams.get("search");

  if (category === null) {
    category = "all";
  }
  if (sort === null) {
    sort = "default";
  }
  if (minPrice === null) {
    minPrice = "";
  }
  if (maxPrice === null) {
    maxPrice = "";
  }
  if (search === null) {
    search = "";
  }

  function changeCategory(val) {
    const p = new URLSearchParams(searchParams);
    p.set("category", val);
    setSearchParams(p);
  }

  function changeSort(val) {
    const p = new URLSearchParams(searchParams);
    p.set("sort", val);
    setSearchParams(p);
  }

  function changeMinPrice(val) {
    const p = new URLSearchParams(searchParams);
    p.set("minPrice", val);
    setSearchParams(p);
  }

  function changeMaxPrice(val) {
    const p = new URLSearchParams(searchParams);
    p.set("maxPrice", val);
    setSearchParams(p);
  }

  const productsQuery = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  let allCategories = [
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  let content = null;

  if (productsQuery.isLoading === true) {
    content = (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (productsQuery.isError === true) {
    content = (
      <div className="flex flex-col items-center rounded bg-white px-6 py-20 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-4xl text-red-500">
          <FaExclamationTriangle />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-gray-800">
          Something went wrong
        </h2>
        <p className="max-w-sm text-gray-500">
          We couldn't load the products right now. Please check your connection
          and try again later.
        </p>
      </div>
    );
  }

  if (productsQuery.isSuccess === true) {
    let filteredProducts = productsQuery.data;

    if (search !== "") {
      let lowerSearch = search.toLowerCase();
      filteredProducts = filteredProducts.filter(function (product) {
        return product.title.toLowerCase().includes(lowerSearch);
      });
    }

    if (category !== "all") {
      filteredProducts = filteredProducts.filter(function (product) {
        return product.category === category;
      });
    }

    if (minPrice !== "") {
      filteredProducts = filteredProducts.filter(function (product) {
        return product.price >= Number(minPrice);
      });
    }

    if (maxPrice !== "") {
      filteredProducts = filteredProducts.filter(function (product) {
        return product.price <= Number(maxPrice);
      });
    }

    if (sort === "low-to-high") {
      filteredProducts = filteredProducts.slice().sort(function (a, b) {
        return a.price - b.price;
      });
    }
    if (sort === "high-to-low") {
      filteredProducts = filteredProducts.slice().sort(function (a, b) {
        return b.price - a.price;
      });
    }

    let searchText = null;
    if (search !== "") {
      searchText = (
        <p className="mt-1 text-sm text-gray-500">
          Showing results for {search}
        </p>
      );
    }

    let heading = "All Products";
    if (category !== "all") {
      heading = category.charAt(0).toUpperCase() + category.slice(1);
    }

    if (filteredProducts.length === 0) {
      content = (
        <div className="flex flex-col items-center rounded bg-white px-6 py-20 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-4xl text-orange-500">
            <FaSearch />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-800">
            No products found
          </h2>
          <p className="mb-8 max-w-sm text-gray-500">
            We couldn't find anything matching your search. Try adjusting or
            clearing your filters.
          </p>

          <button
            onClick={function () {
              setSearchParams({});
            }}
            className="rounded bg-orange-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-orange-600 active:scale-95"
          >
            Clear all filters
          </button>
        </div>
      );
    } else {
      content = (
        <div className="rounded bg-white p-4">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-gray-200 pb-4">
            <div>
              <h1 className="text-xl font-medium text-gray-800">{heading}</h1>
              {searchText}
              <p className="mt-1 text-sm text-gray-500">
                {filteredProducts.length} items
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Sort By:</span>
              <select
                value={sort}
                onChange={function (e) {
                  changeSort(e.target.value);
                }}
                className="cursor-pointer rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:border-orange-500 focus:outline-none"
              >
                <option value="default">Best Match</option>
                <option value="low-to-high">Price low to high</option>
                <option value="high-to-low">Price high to low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map(function (product) {
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={setSelectedProduct}
                />
              );
            })}
          </div>
        </div>
      );
    }
  }

  let modalContent = null;
  if (selectedProduct !== null) {
    modalContent = (
      <ProductModal
        product={selectedProduct}
        onClose={function () {
          setSelectedProduct(null);
        }}
      />
    );
  }

  return (
    <div>
      <div className="mb-4 text-sm text-gray-500">
        <Link to="/" className="text-teal-600 hover:underline">
          Home
        </Link>
        <span className="mx-2">&gt;</span>
        <span>Shop</span>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="lg:w-64 lg:shrink-0">
          <FilterSidebar
            category={category}
            minPrice={minPrice}
            maxPrice={maxPrice}
            categories={allCategories}
            onCategoryChange={changeCategory}
            onMinPriceChange={changeMinPrice}
            onMaxPriceChange={changeMaxPrice}
          />
        </div>
        <div className="min-w-0 flex-1">{content}</div>
      </div>

      {modalContent}
    </div>
  );
}

export default ShopPage;
