import { FaShoppingCart, FaStar, FaTimes } from "react-icons/fa";
import { addToCart } from "../utils/cart";

function ProductModal(props) {
  const product = props.product;
  const onClose = props.onClose;

  function handleAddToCart() {
    addToCart(product);
    onClose();
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-gray-900/60 sm:items-center sm:p-6"
    >
      <div
        onClick={function (e) {
          e.stopPropagation();
        }}
        className="relative flex max-h-screen w-full max-w-4xl flex-col overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-lg md:flex-row md:overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-orange-500 hover:text-white"
        >
          <FaTimes />
        </button>

        <div className="relative flex items-center justify-center border-b border-gray-100 bg-white p-8 md:w-1/2 md:border-b-0 md:border-r">
          <span className="absolute left-5 top-5 rounded bg-orange-500 px-3 py-1 text-xs font-bold uppercase text-white">
            {product.category}
          </span>
          <img
            src={product.image}
            alt={product.title}
            className="h-64 w-full object-contain md:h-96"
          />
        </div>

        <div className="flex flex-col p-6 sm:p-8 md:w-1/2 md:overflow-y-auto">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            {product.title}
          </h2>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded bg-green-600 px-3 py-1 text-white">
              <FaStar className="text-xs" />
              <span className="text-sm font-bold">{product.rating.rate}</span>
            </div>
            <span className="text-sm text-gray-500">
              {product.rating.count} reviews
            </span>
          </div>

          <p className="mb-6 text-gray-600">{product.description}</p>

          <div className="mt-auto border-t border-gray-100 pt-6">
            <p className="mb-5 text-4xl font-extrabold text-orange-600">
              ${product.price}
            </p>

            <button
              onClick={handleAddToCart}
              className="flex w-full items-center justify-center gap-2 rounded bg-orange-500 py-3 text-base font-bold text-white transition hover:bg-orange-600 active:scale-95"
            >
              <FaShoppingCart />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
