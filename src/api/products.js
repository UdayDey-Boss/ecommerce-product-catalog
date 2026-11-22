export function getProducts() {
  return fetch("https://dummyjson.com/products?limit=0").then(
    function (response) {
      return response.json();
    },
  );
}
