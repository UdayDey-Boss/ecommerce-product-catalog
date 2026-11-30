import { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaTimes } from "react-icons/fa";
import { getCart, removeFromCart } from "../utils/cart";

function CartPage() {
  const [cartItems, setCartItems] = useState(getCart());

  function handleRemove(id) {
    removeFromCart(id);
    setCartItems(getCart());
  }

  let totalPrice = 0;
  for (let i = 0; i < cartItems.length; i++) {
    totalPrice = totalPrice + cartItems[i].price;
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col items-center rounded-lg border border-dashed border-gray-300 bg-white px-6 py-20 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-4xl text-orange-500">
            <FaShoppingCart />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-800">
            Your cart is empty
          </h2>
          <p className="mb-8 max-w-sm text-gray-500">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link
            to="/shop"
            className="rounded bg-orange-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-orange-600 active:scale-95"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 rounded-lg bg-white p-4 sm:p-6">
        <h1 className="mb-5 border-b border-gray-200 pb-3 text-xl font-bold text-gray-800 sm:text-2xl">
          <span className="border-l-4 border-orange-500 pl-3">
            Your Shopping Cart
          </span>
        </h1>

        <div className="flex flex-col gap-4">
          {cartItems.map(function (item) {
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-20 w-20 shrink-0 object-contain"
                  />
                  <div>
                    <p className="mb-1 text-xs font-bold uppercase text-gray-400">
                      {item.category}
                    </p>
                    <h3 className="line-clamp-1 font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="font-bold text-orange-600">${item.price}</p>
                  </div>
                </div>

                <button
                  onClick={function () {
                    handleRemove(item.id);
                  }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                >
                  <FaTimes />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg bg-white p-6">
        <h2 className="text-lg font-bold text-gray-800">Total</h2>
        <p className="text-3xl font-extrabold text-orange-600">
          ${totalPrice.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default CartPage;
