function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;

  const cart = getCart();
  let totalAmount = 0;
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<tr><td colspan="6" class="text-center">Your cart is empty</td></tr>';
    document.getElementById("total-amount").innerText = 0;
    return;
  }

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    totalAmount += itemTotal;

    cartItems.innerHTML += `
      <tr>
        <td><img src="${item.imageUrl}" width="50" alt="${item.name}"></td>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="changeQuantity(${index},-1)">-</button>
          ${item.quantity}
          <button class="btn btn-sm btn-secondary" onclick="changeQuantity(${index},1)">+</button>
        </td>
        <td>₹${itemTotal}</td>
        <td><button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">X</button></td>
      </tr>
    `;
  });

  document.getElementById("total-amount").innerText = totalAmount;
}

function addToCart(id, name, price, imageUrl) {
  const cart = getCart();
  price = parseFloat(price);

  const itemIndex = cart.findIndex((item) => item.id === id);
  if (itemIndex !== -1) {
    cart[itemIndex].quantity += 1;
  } else {
    cart.push({ id, name, price, imageUrl, quantity: 1 });
  }

  saveCart(cart);
  updateCartCounter();
  alert(`${name} added to cart!`);
}

function updateCartCounter() {
  const badge = document.querySelector(".cart-badge");
  if (!badge) return;

  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.innerText = count;
}

function changeQuantity(index, change) {
  const cart = getCart();
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) cart.splice(index, 1);
  saveCart(cart);
  loadCart();
  updateCartCounter();
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  loadCart();
  updateCartCounter();
}

async function checkout() {
  const userId = getUserId();
  if (!userId) {
    alert("Please login to place an order.");
    window.location.href = "login.html";
    return;
  }

  const cart = getCart();
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  const productQuantities = {};
  let totalAmount = 0;

  cart.forEach((item) => {
    productQuantities[item.id] = item.quantity;
    totalAmount += item.price * item.quantity;
  });

  try {
    const order = await placeOrder(userId, productQuantities, totalAmount);
    saveCart([]);
    updateCartCounter();
    alert(`Order placed successfully! Order ID: ${order.id}`);
    window.location.href = "orders.html";
  } catch (error) {
    console.error("Checkout error:", error);
    alert("Failed to place order. Please try again.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  updateCartCounter();
});
