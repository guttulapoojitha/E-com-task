let allProducts = [];
let cart = [];


function getProducts() {
  $.ajax({
    url: "https://fakestoreapi.com/products",
    method: "GET",
    success: function (data) {
      allProducts = data;
      displayProducts(data);
    },
    error: function () {
      alert("Failed to load products");
    }
  });
}


function displayProducts(products) {
  let product = "";
  products.forEach(prod => {
    product += `
      <div class="card">
        <img src="${prod.image}" />
        <h4>${prod.title}</h4>
        <p>₹ ${prod.price}</p>
        <button onclick="addToCart(${prod.id}, '${prod.title}')">
          Add to Cart
        </button>
      </div>
    `;
  });
  $("#product-List").html(product);
}


function addToCart(id, title) {
  cart.push({ id, title });
  renderCart();
}


function renderCart() {
  let carts = "";
  cart.forEach(item => {
    carts += `<li>${item.title}</li>`;
  });
  $("#cartItems").html(carts);
}


$("#search").on("keyup", function () {
  let searchProduct = $(this).val().toLowerCase();
  let filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(searchProduct)
  );
  displayProducts(filteredProducts);
});


$("#checkoutForm").submit(function (e) {
  e.preventDefault();

  $.ajax({
    url: "https://jsonplaceholder.typicode.com/posts",
    type: "POST",
    data: { cart },
    success: function () {
      alert("Order placed successfully!");
      cart = [];
      renderCart();
    },
    error: function () {
      alert("Order failed");
    }
  });
});


$(document).ready(function () {
  getProducts();
});
