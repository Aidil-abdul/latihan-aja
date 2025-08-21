function tampilkanKeranjang() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const container = document.getElementById('cart-items');
  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-gray-600 ml-133">Keranjang anda masih kosong.</p>';
    return;
  }

  cart.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'bg-white p-4 rounded shadow flex justify-between items-center';
    el.innerHTML = `
      <div>
        <h2 class="font-semibold">${item.name}</h2>
        <p class="text-gray-600">Harga: ${item.price}</p>
        <p class="text-gray-600">Jumlah: ${item.qty}</p>
        <div class="flex gap-2 mt-2">
          <button onclick="tambahJumlah(${index})" class="bg-green-500 text-white px-2 rounded">+</button>
          <button onclick="kurangiJumlah(${index})" class="bg-yellow-500 text-white px-2 rounded">-</button>
          <button onclick="hapusProduk(${index})" class="bg-red-500 text-white px-2 rounded">Hapus</button>
        </div>
      </div>
    `;
    container.appendChild(el);
  });
}

function tambahJumlah(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart[index].qty += 1;
  localStorage.setItem('cart', JSON.stringify(cart));
  tampilkanKeranjang();
}

function kurangiJumlah(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart[index].qty > 1) {
    cart[index].qty -= 1;
  } else {
    cart.splice(index, 1);
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  tampilkanKeranjang();
}

function hapusProduk(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  tampilkanKeranjang();
}

function checkout() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    alert('Keranjang masih kosong!');
    return;
  }

  // Di dunia nyata, data ini akan dikirim ke server
  alert('Checkout berhasil!');
  localStorage.removeItem('cart');
  tampilkanKeranjang();
}

document.addEventListener('DOMContentLoaded', tampilkanKeranjang);
