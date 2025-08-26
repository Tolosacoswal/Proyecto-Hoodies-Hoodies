  // --- Catálogo de productos ---
  const products = [
    { id: 1, name: "Hoodies", price: 80000, image: "imagenes/imagen-1.jpg" },
    { id: 2, name: "Hoodies", price: 80000, image: "imagenes/imagen-2.jpg" },
    { id: 3, name: "Hoodies", price: 80000, image: "imagenes/imagen-3.jpg" },
    { id: 4, name: "Hoodies", price: 80000, image: "imagenes/imagen-4.jpg" },
    { id: 5, name: "Hoodies", price: 80000, image: "imagenes/imagen-5.jpg" },
    { id: 6, name: "Hoodies", price: 80000, image: "imagenes/imagen-6.jpg" },
    { id: 7, name: "Hoodies", price: 80000, image: "imagenes/imagen-7.jpg" },
    { id: 8, name: "Hoodies", price: 80000, image: "imagenes/imagen-8.jpg" },
    { id: 9, name: "Hoodies", price: 80000, image: "imagenes/imagen-9.jpg" },
    { id: 10, name: "Hoodies", price: 80000, image: "imagenes/imagen-10.jpg" },
    { id: 11, name: "Hoodies", price: 80000, image: "imagenes/imagen-11.jpg" },
    { id: 12, name: "Hoodies", price: 80000, image: "imagenes/imagen-12.jpg" }
  
  ];

// --- 1. Renderizar productos ---
function renderProducts() {
    // Seleccionamos el contenedor de productos
    const productList = document.getElementById("product-list");
  
    // Lo limpiamos antes de volver a pintar
    productList.innerHTML = "";
  
    // Recorremos el catálogo y creamos una tarjeta para cada producto
    products.forEach(p => {
      const card = document.createElement("div");
      card.classList.add("card");
  
      // Contenido de la tarjeta
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">$${p.price.toLocaleString()}</p>
        <button onclick="addToCart(${p.id})">Agregar al carrito</button>
      `;
  
      // Lo agregamos al contenedor
      productList.appendChild(card);
    });
  }
  
  // Al cargar la página mostramos los productos
  renderProducts();
  


  