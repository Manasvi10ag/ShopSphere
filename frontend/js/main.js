// file: frontend/js/main.js
document.addEventListener('DOMContentLoaded', async () => {
  const res = await fetch('/api/products');
  const products = await res.json();
  const container = document.getElementById('products');
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>₹ ${p.price.toFixed(2)}</p>
      <p>${p.description ? p.description.substring(0,80) : ''}</p>
      <div>
        <a href="/product.html?id=${p._id}" class="btn">View</a>
        <button class="btn add" data-id="${p._id}" data-name="${encodeURIComponent(p.name)}" data-price="${p.price}" data-image="${encodeURIComponent(p.image)}">Add to cart</button>
      </div>
    `;
    container.appendChild(card);
  });

  document.body.addEventListener('click', (e) => {
    if (e.target.classList.contains('add')) {
      const id = e.target.dataset.id;
      const name = decodeURIComponent(e.target.dataset.name);
      const price = parseFloat(e.target.dataset.price);
      const image = decodeURIComponent(e.target.dataset.image);
      addToCart({ productId: id, name, price, image, quantity: 1 });
      alert('Added to cart');
    }
  });
});

function addToCart(item) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const found = cart.find(i => i.productId === item.productId);
  if (found) found.quantity += item.quantity;
  else cart.push(item);
  localStorage.setItem('cart', JSON.stringify(cart));
}
