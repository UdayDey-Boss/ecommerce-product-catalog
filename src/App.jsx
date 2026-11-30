import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-100 text-gray-800">
          <Header />

          <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </main>

          <footer className="mt-10 bg-gray-900 text-gray-300">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
              <div>
                <p className="mb-3 text-xl font-extrabold text-white">
                  Shop <span className="text-orange-500">Catalog</span>
                </p>
                <p className="text-sm">
                  Your one stop shop for electronics, jewelery and fashion.
                </p>
              </div>

              <div>
                <p className="mb-3 font-bold text-white">Quick Links</p>
                <div className="flex flex-col gap-2 text-sm">
                  <Link to="/" className="hover:text-orange-500">
                    Home
                  </Link>
                  <Link to="/shop" className="hover:text-orange-500">
                    Shop
                  </Link>
                  <Link to="/cart" className="hover:text-orange-500">
                    My Cart
                  </Link>
                </div>
              </div>

              <div>
                <p className="mb-3 font-bold text-white">Categories</p>
                <div className="flex flex-col gap-2 text-sm">
                  <Link
                    to="/shop?category=electronics"
                    className="hover:text-orange-500"
                  >
                    Electronics
                  </Link>
                  <Link
                    to="/shop?category=jewelery"
                    className="hover:text-orange-500"
                  >
                    Jewelery
                  </Link>
                  <Link
                    to="/shop?category=men's clothing"
                    className="hover:text-orange-500"
                  >
                    Men's Clothing
                  </Link>
                  <Link
                    to="/shop?category=women's clothing"
                    className="hover:text-orange-500"
                  >
                    Women's Clothing
                  </Link>
                </div>
              </div>

              <div>
                <p className="mb-3 font-bold text-white">Account</p>
                <div className="flex flex-col gap-2 text-sm">
                  <Link to="/login" className="hover:text-orange-500">
                    Login
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-400">
              © Shop Catalog. All rights reserved.
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
