// file: frontend/js/cart.js
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  document.getElementById('checkoutBtn').addEventListener('click', checkout);
});

function renderCart() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const el = document.getElementById('cartItems');
  el.innerHTML = '';
  let total = 0;
  cart.forEach((item, idx) => {
    total += item.price * item.quantity;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <h4>${item.name}</h4>
        <p>₹ ${item.price.toFixed(2)}</p>
        <label>Qty: <input type="number" min="1" value="${item.quantity}" data-idx="${idx}" class="qty" /></label>
        <button class="remove" data-idx="${idx}">Remove</button>
      </div>
    `;
    el.appendChild(div);
  });
  document.getElementById('total').textContent = '₹ ' + total.toFixed(2);

  el.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove')) {
      const idx = e.target.dataset.idx;
      cart.splice(idx, 1);
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    }
  });

  el.addEventListener('change', (e) => {
    if (e.target.classList.contains('qty')) {
      const idx = e.target.dataset.idx;
      const q = parseInt(e.target.value || '1');
      cart[idx].quantity = q;
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    }
  });
}

async function checkout() {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('Please login to checkout');
    return location.href = '/login.html';
  }
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  if (!cart.length) return alert('Cart empty');

  const items = cart.map(i => ({ productId: i.productId, quantity: i.quantity }));
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({ items, total })
  });

  const data = await res.json();
  if (res.ok) {
    localStorage.removeItem('cart');
    alert('Order placed. Order ID: ' + data.orderId);
    location.href = '/';
  } else {
    alert('Checkout error: ' + (data.msg || data.error || JSON.stringify(data)));
  }
}
