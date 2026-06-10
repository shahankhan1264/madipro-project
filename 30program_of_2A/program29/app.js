// --------------------
// Global Variables
// --------------------
let allProducts = [];
let cart = []; // { product, quantity }

// --------------------
// Fetch Products from JSON
// --------------------
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    showProducts(allProducts);
    updateDashboard(); // ✅ yahi pe dashboard call karo
  })
  .catch(err => console.log(err));

// --------------------
// Display Products as Cards
// --------------------
function showProducts(products) {
  const productBox = document.getElementById("products");

  productBox.innerHTML = products.map(p => `
    <div class="col-md-4 mb-4">
      <div class="card h-100 shadow">
        <img src="${p.image}" class="card-img-top">
        <div class="card-body text-center">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text">₹${p.price}</p>
          <button class="btn btn-success" onclick="addToCart('${p.name}')">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

// --------------------
// Filter Products by Category
// --------------------
function filterCategory(category) {
  if (category === "all") {
    showProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === category);
    showProducts(filtered);
  }
}

// --------------------
// Add Product to Cart
// --------------------
function addToCart(name) {
  const product = allProducts.find(p => p.name === name);

  const existing = cart.find(item => item.product.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product: product, quantity: 1 });
  }

  updateCart();
}

// --------------------
// Remove Product from Cart
// --------------------
function removeFromCart(name) {
  cart = cart.filter(item => item.product.name !== name);
  updateCart();
}

// --------------------
// Update Cart UI (Navbar)
// --------------------
function updateCart() {
  const cartBox = document.getElementById("cartItems");
  const totalBox = document.getElementById("cartTotal");
  const countBox = document.getElementById("cartCount");

  if (cart.length === 0) {
    cartBox.innerHTML = "Cart is empty";
    totalBox.innerText = 0;
    countBox.innerText = 0;
    return;
  }

  let totalAmount = 0;
  let totalItems = 0;

  cartBox.innerHTML = "";

  cart.forEach(item => {
    totalAmount += item.product.price * item.quantity;
    totalItems += item.quantity;

    cartBox.innerHTML += `
      <div class="d-flex justify-content-between align-items-center mb-1">
        <span>${item.product.name} x ${item.quantity}</span>
        <div>
          <span>₹${item.product.price * item.quantity}</span>
          <button class="btn btn-sm btn-danger ms-2" onclick="removeFromCart('${item.product.name}')">
            &times;
          </button>
        </div>
      </div>
    `;
  });

  totalBox.innerText = totalAmount;
  countBox.innerText = totalItems;
}

// --------------------
// Dashboard
// --------------------
function updateDashboard() {
  // Ensure DOM elements exist
  const chartEl = document.getElementById('productChart');
  const tableEl = document.querySelector('#productsTable tbody');
  if (!chartEl || !tableEl) return;

  // Category wise count
  const categoryCount = allProducts.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  // Chart
  const ctx = chartEl.getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(categoryCount),
      datasets: [{
        label: 'Products Count',
        data: Object.values(categoryCount),
        backgroundColor: ['#0d6efd', '#6c757d', '#198754']
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });

  // Table
  tableEl.innerHTML = '';
  allProducts.forEach(p => {
    tableEl.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>${p.category}</td>
        <td>${p.price}</td>
      </tr>
    `;
  });
}




