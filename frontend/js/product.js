// file: frontend/js/product.js
document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if (!id) return;
  const res = await fetch('/api/products/' + id);
  if (!res.ok) { document.body.innerHTML = '<p>Product not found</p>'; return; }
  const p = await res.json();

  document.getElementById('title').textContent = p.name;
  document.getElementById('img').src = p.image;
  document.getElementById('desc').textContent = p.description;
  document.getElementById('price').textContent = '₹ ' + p.price.toFixed(2);

  document.getElementById('addBtn').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('qty').value || '1');
    addToCart({ productId: p._id, name: p.name, price: p.price, image: p.image, quantity: qty });
    alert('Added to cart');
  });
});

function addToCart(item) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const found = cart.find(i => i.productId === item.productId);
  if (found) found.quantity += item.quantity;
  else cart.push(item);
  localStorage.setItem('cart', JSON.stringify(cart));
}
