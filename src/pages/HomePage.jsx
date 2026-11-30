import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FaArrowRight, FaExclamationTriangle } from "react-icons/fa";
import { getProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import ProductModal from "../components/ProductModal";

function getCategoryImage(allProducts, categoryName) {
  for (let i = 0; i < allProducts.length; i++) {
    if (allProducts[i].category === categoryName) {
      return allProducts[i].image;
    }
  }
  return "";
}

function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const productsQuery = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  let content = null;

  let heroImage = "";
  let electronicsImage = "";
  let jeweleryImage = "";

  if (productsQuery.isSuccess === true) {
    let allProducts = productsQuery.data;

    if (allProducts.length > 0) {
      heroImage = allProducts[0].image;
    }

    electronicsImage = getCategoryImage(allProducts, "electronics");
    jeweleryImage = getCategoryImage(allProducts, "jewelery");
  }

  if (productsQuery.isLoading === true) {
    content = (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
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
      <div className="flex flex-col items-center rounded bg-white px-6 py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl text-red-500">
          <FaExclamationTriangle />
        </div>
        <h2 className="mb-2 text-xl font-bold text-gray-800">
          Something went wrong
        </h2>
        <p className="text-gray-500">
          We couldn't load the products. Please try again later.
        </p>
      </div>
    );
  }

  if (productsQuery.isSuccess === true) {
    let allProducts = productsQuery.data;

    let featuredProducts = allProducts.slice(0, 6);
    let moreProducts = allProducts.slice(6, 18);

    content = (
      <div>
        <div className="mb-8 rounded bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
            <h2 className="border-l-4 border-orange-500 pl-3 text-xl font-bold text-gray-800">
              Featured Products
            </h2>
            <Link
              to="/shop"
              className="rounded border border-orange-500 px-5 py-2 text-xs font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white"
            >
              SHOP ALL PRODUCTS
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2 p-4 md:grid-cols-3 lg:grid-cols-6">
            {featuredProducts.map(function (product) {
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

        <div className="mb-8 rounded bg-white">
          <div className="border-b border-gray-200 px-4 py-3">
            <h2 className="border-l-4 border-orange-500 pl-3 text-xl font-bold text-gray-800">
              Categories
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-4">
            <Link
              to="/shop?category=electronics"
              className="group overflow-hidden rounded-lg border border-blue-200 bg-white transition hover:border-blue-400 hover:shadow-lg"
            >
              <div className="flex h-36 items-center justify-center bg-blue-100 p-4">
                <img
                  src={getCategoryImage(allProducts, "electronics")}
                  alt="Electronics"
                  className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
                />
              </div>
              <p className="bg-blue-50 p-3 text-center text-sm font-bold text-blue-700">
                Electronics
              </p>
            </Link>

            <Link
              to="/shop?category=jewelery"
              className="group overflow-hidden rounded-lg border border-yellow-200 bg-white transition hover:border-yellow-400 hover:shadow-lg"
            >
              <div className="flex h-36 items-center justify-center bg-yellow-100 p-4">
                <img
                  src={getCategoryImage(allProducts, "jewelery")}
                  alt="Jewelery"
                  className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
                />
              </div>
              <p className="bg-yellow-50 p-3 text-center text-sm font-bold text-yellow-700">
                Jewelery
              </p>
            </Link>

            <Link
              to="/shop?category=men's clothing"
              className="group overflow-hidden rounded-lg border border-green-200 bg-white transition hover:border-green-400 hover:shadow-lg"
            >
              <div className="flex h-36 items-center justify-center bg-green-100 p-4">
                <img
                  src={getCategoryImage(allProducts, "men's clothing")}
                  alt="Men's Clothing"
                  className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
                />
              </div>
              <p className="bg-green-50 p-3 text-center text-sm font-bold text-green-700">
                Men's Clothing
              </p>
            </Link>

            <Link
              to="/shop?category=women's clothing"
              className="group overflow-hidden rounded-lg border border-pink-200 bg-white transition hover:border-pink-400 hover:shadow-lg"
            >
              <div className="flex h-36 items-center justify-center bg-pink-100 p-4">
                <img
                  src={getCategoryImage(allProducts, "women's clothing")}
                  alt="Women's Clothing"
                  className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
                />
              </div>
              <p className="bg-pink-50 p-3 text-center text-sm font-bold text-pink-700">
                Women's Clothing
              </p>
            </Link>
          </div>
        </div>

        <div className="rounded bg-white p-4">
          <h2 className="mb-4 border-l-4 border-orange-500 pl-3 text-xl font-bold text-gray-800">
            Just For You
          </h2>
          <div className="mb-6 grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
            {moreProducts.map(function (product) {
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={setSelectedProduct}
                />
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded border border-orange-500 px-10 py-2 text-sm font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white"
            >
              LOAD MORE
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </div>
    );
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
      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <div className="flex items-center justify-between gap-6 rounded bg-gray-900 p-8 sm:p-10 lg:col-span-2">
          <div>
            <p className="mb-2 text-sm font-bold uppercase text-orange-500">
              New Arrivals
            </p>
            <h1 className="mb-3 text-3xl font-extrabold text-white sm:text-4xl">
              Best Deals on
              <span className="block text-orange-500">
                Electronics & Fashion
              </span>
            </h1>
            <p className="mb-6 max-w-sm text-sm text-gray-300">
              Shop the latest gadgets, jewelery and clothing, all in one place.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600 active:scale-95"
            >
              Shop Now
              <FaArrowRight />
            </Link>
          </div>

          <div className="hidden items-center justify-center sm:flex">
            <img
              src={heroImage}
              alt="Hero Product"
              className="h-32 w-32 object-contain drop-shadow-2xl md:h-48 md:w-48"
            />
          </div>
        </div>

        <div className="grid gap-4">
          <Link
            to="/shop?category=electronics"
            className="flex items-center justify-between rounded bg-orange-500 p-6 text-white transition hover:bg-orange-600"
          >
            <div>
              <p className="text-lg font-bold">Electronics</p>
              <p className="flex items-center gap-1 text-sm">
                Shop Now
                <FaArrowRight className="text-xs" />
              </p>
            </div>

            <img
              src={electronicsImage}
              alt="Electronics"
              className="h-16 w-16 object-contain drop-shadow-md"
            />
          </Link>

          <Link
            to="/shop?category=jewelery"
            className="flex items-center justify-between rounded border border-orange-200 bg-white p-6 text-gray-800 transition hover:border-orange-500"
          >
            <div>
              <p className="text-lg font-bold">Jewelery</p>
              <p className="flex items-center gap-1 text-sm text-orange-600">
                Shop Now
                <FaArrowRight className="text-xs" />
              </p>
            </div>

            <img
              src={jeweleryImage}
              alt="Jewelery"
              className="h-16 w-16 object-contain drop-shadow-md"
            />
          </Link>
        </div>
      </div>

      {content}
      {modalContent}
    </div>
  );
}

export default HomePage;
