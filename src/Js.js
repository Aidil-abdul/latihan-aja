async function ambilData() {
    try {
        const response= await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        const displayhtml = document.querySelectorAll(`.data-product`)                               

        data.forEach(d => {
            const Element = document.createElement("div");
            Element.className ="p-4 rounded-lg shadow-lg bg-white flex flex-col justify-between items-center hover:shadow-xl hover:scale-105 transition-all duration-300";;
            Element.innerHTML =`
            <a class="detailed">
            <img src="${d.image}" alt="${d.title}" class="w-full h-24 mt-17 object-contain">
            <div class="text-xs text-yellow-500 mt-1 mb-1"> ⭐ ${d.rating.rate} (${d.rating.count})</div>
            <h3 class="text-md font-semibold text-gray-800 line-clamp-2">${d.title}</h3>
            <p class="text-sm text-gray-600 mb-2"> 💲${d.price}</p>
            <button id="button" class = "cursor-pointer h-[48px] text-white bg-[#089DDD] hover-bg-[#089DDD] focus:ringn-4 font-medium rounded-full text-sm px-5 py2.5 mx-auto my-auto" onclick="window.location.href='detil.html?id=${d.id}'">Detail barang</button>         
            </a> `;
            displayhtml.forEach(container => {
                container.appendChild(Element.cloneNode(true));
                
            });
        });

    } catch(error) {
        console.error("Terjadi kesalahan saat mengambil data:", error);
    }
}
ambilData();



