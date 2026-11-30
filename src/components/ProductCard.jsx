import { FaStar } from "react-icons/fa";

function ProductCard(props) {
  const product = props.product;
  const onClick = props.onClick;

  return (
    <div
      onClick={function () {
        onClick(product);
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:border-orange-400 hover:shadow-xl"
    >
      <div className="aspect-square w-full overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain p-6 mix-blend-multiply transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h2 className="mb-2 line-clamp-2 min-h-10 text-sm text-gray-700">
          {product.title}
        </h2>

        <p className="mb-2 text-lg font-bold text-orange-500">
          ${product.price}
        </p>

        <div className="mt-auto flex items-center gap-1">
          <FaStar className="text-xs text-yellow-400" />
          <span className="text-xs font-semibold text-gray-700">
            {product.rating.rate}
          </span>
          <span className="text-xs text-gray-400">
            ({product.rating.count})
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
