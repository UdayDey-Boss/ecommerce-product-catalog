export function getProducts() {
  return fetch("https://fakestoreapi.com/products").then(function (response) {
    return response.json();
  });
}

export function getCategories() {
  return fetch("https://fakestoreapi.com/products/categories").then(
    function (response) {
      return response.json();
    },
  );
}

export function loginUser(username, password) {
  return fetch("https://fakestoreapi.com/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: username,
      password: password,
    }),
  }).then(function (response) {
    if (response.ok === false) {
      throw new Error("Invalid credentials");
    }
    return response.json();
  });
}
