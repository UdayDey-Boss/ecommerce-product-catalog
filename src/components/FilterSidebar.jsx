function FilterSidebar(props) {
  let allStyle = "text-left text-sm text-gray-600 hover:text-orange-600";
  if (props.category === "all") {
    allStyle = "text-left text-sm font-semibold text-orange-600";
  }

  return (
    <div className="rounded bg-white p-4">
      <h2 className="mb-3 text-sm font-bold text-gray-800">Category</h2>
      <div className="mb-6 flex flex-col gap-2 border-b border-gray-200 pb-6">
        <button
          onClick={function () {
            props.onCategoryChange("all");
          }}
          className={allStyle}
        >
          All Categories
        </button>

        {props.categories.map(function (cat) {
          let textStyle =
            "text-left text-sm capitalize text-gray-600 hover:text-orange-600";
          if (props.category === cat) {
            textStyle =
              "text-left text-sm font-semibold capitalize text-orange-600";
          }

          return (
            <button
              key={cat}
              onClick={function () {
                props.onCategoryChange(cat);
              }}
              className={textStyle}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <h2 className="mb-3 text-sm font-bold text-gray-800">Price Range ($)</h2>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={props.minPrice}
          onChange={function (e) {
            props.onMinPriceChange(e.target.value);
          }}
          className="w-full rounded border border-gray-300 px-2 py-2 text-sm text-gray-800 focus:border-orange-500 focus:outline-none"
          placeholder="Min"
        />
        <span className="text-gray-400">-</span>
        <input
          type="number"
          value={props.maxPrice}
          onChange={function (e) {
            props.onMaxPriceChange(e.target.value);
          }}
          className="w-full rounded border border-gray-300 px-2 py-2 text-sm text-gray-800 focus:border-orange-500 focus:outline-none"
          placeholder="Max"
        />
      </div>
    </div>
  );
}

export default FilterSidebar;
