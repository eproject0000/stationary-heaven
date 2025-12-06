// Load cart from localStorage
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

// Function to update quantity
function changeQty(button, delta) {
  const input = button.parentElement.querySelector('.qty-input');
  let current = parseInt(input.value);
  current += delta;
  if (current < 1) current = 1;
  input.value = current;
}

// Function to add item to cart
function addToCartWithQty(name, price, button) {
  const cardBody = button.closest('.card-body');
  const qty = parseInt(cardBody.querySelector('.qty-input').value);

  // Check if item already exists in cart
  const existingIndex = cartItems.findIndex(item => item.name === name);
  if (existingIndex >= 0) {
    cartItems[existingIndex].quantity += qty;
  } else {
    cartItems.push({ name, price, quantity: qty });
  }

  // Save to localStorage
  localStorage.setItem('cartItems', JSON.stringify(cartItems));

  // Update cart badge if exists
  const cartCount = document.getElementById('cartCount');
  if (cartCount) {
    cartCount.textContent = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }

  alert(`${qty} ${name}(s) added to cart!`);
}

