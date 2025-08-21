function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

const productId = getProductIdFromUrl();

fetch(`https://fakestoreapi.com/products/${productId}`) 
  .then(res => res.json())
  .then(product => {
    const container = document.getElementById('product-detail');
    container.innerHTML = `
      <img src="${product.image}" alt="" class="w-1/3 bg-blue-300 h-40 flex items-center justify-center text-white font-bold text-xl rounded">
      <p classs="font-bold">${product.title}</p>
      <p class="text-gray-700 mb-1">${product.description} </p>
      <div class="text-xs text-yellow-500 mt-1 mb-1"> ⭐ ${product.rating.rate} (${product.rating.count})</div>
      <p class="text-gray-700 mb-3"> $ ${product.price}</p>
      <a href="Home.html" class="text-blue-600 hover:underline">← Kembali ke daftar produk</a>
      <button onclick='tambahKeKeranjang(${JSON.stringify(product)})'
       class="cursor-pointer h-[48px] text-white bg-[#089DDD] hover-bg-[#089DDD] focus:ringn-4 font-medium rounded-full text-sm px-5 py2.5 mx-auto my-auto">
       Tambah ke Keranjang
      </button>
    `;
})
  .catch(error => {
    document.getElementById('product-detail').innerHTML = 
      `<p class="text-red-600">Gagal memuat detail produk.</p>`;
    console.error('Error:', error);
});

function tambahKeKeranjang(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === product.id);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Produk ditambahkan ke keranjang!');
}

function tambahKeKeranjang(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === product.id);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Produk ditambahkan ke keranjang!');
}

