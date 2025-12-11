function actualizarCarrito() {
    var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    var listaCarrito = document.getElementById("lista");
    listaCarrito.innerHTML = '';

    carrito.forEach((producto, index) => {
        var li = document.createElement("li");
        li.textContent = producto.nombre + ' - $ ' + producto.precio + " ";

        var btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.style.marginLeft = "10px";
        btnEliminar.addEventListener("click", function() {
            eliminarProducto(index);
        });

        li.appendChild(btnEliminar);
        listaCarrito.appendChild(li);
        listaCarrito.appendChild(document.createElement("br"));
    });
}

function eliminarProducto(indice) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.splice(indice, 1); 

    localStorage.setItem("carrito", JSON.stringify(carrito));

    actualizarCarrito();
}

let boton1 = document.getElementById("boton1");
let boton2 = document.getElementById("boton2");
let boton3 = document.getElementById("boton3");
let boton4 = document.getElementById("boton4");
let boton5 = document.getElementById("boton5");
let boton6 = document.getElementById("boton6");
let boton7 = document.getElementById("boton7");
let boton8 = document.getElementById("boton8");
let boton9 = document.getElementById("boton9");

boton1.addEventListener("click", function(){
let producto = {id:1, nombre: "Camara de seguridad GADNIC", precio: 25500};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

boton2.addEventListener("click", function(){
let producto = {id:2, nombre: "Wifi IP Gadnic DM200W Full HD", precio: 32000};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

boton3.addEventListener("click", function(){
let producto = {id:3, nombre: "Camara TP_Link", precio: 22900};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

boton4.addEventListener("click", function(){
let producto = {id:4, nombre: "PlayStation 5", precio: 1542900};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

boton5.addEventListener("click", function(){
let producto = {id:5, nombre: "Xbox series X", precio: 1450000};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

boton6.addEventListener("click", function(){
let producto = {id:6, nombre: "Nintendo Switch", precio: 850000};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

boton7.addEventListener("click", function(){
let producto = {id:7, nombre: "Microondas Bgh Digital Quick", precio: 182399};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

boton8.addEventListener("click", function(){
let producto = {id:8, nombre: "Pava Eléctrica Blanca 1.7L AP175B Liliana", precio: 34100};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

boton9.addEventListener("click", function(){
let producto = {id:9, nombre: "Cafetera Expresso Digital Suono", precio: 148999};
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
carrito.push(producto);
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
});

let vaciar = document.getElementById("vaciar-carrito");
vaciar.addEventListener("click", function(){
localStorage.removeItem("carrito");
actualizarCarrito();
})

let productosAPI = [];

fetch('https://fakestoreapi.com/products') 
    .then(response => response.json()) 
    .then(data => { 
        productosAPI = data; 
        const contenedor = document.getElementById("productos-container");
        data.forEach(producto => { 
            const productoCard = `
                <div class="card"> 
                    <img src="${producto.image}" alt="${producto.title}" width="200px"> 
                    <h3>${producto.title}</h3> 
                    <p>Precio: $${producto.price}</p> 
                    <button onclick="agregarAlCarrito(${producto.id})">Añadir al carrito</button> 
                </div>
            `;
            contenedor.innerHTML += productoCard; 
        });
    });
    

function agregarAlCarrito(id) {
    const producto = productosAPI.find(p => p.id === id);

    if (!producto) {
        console.log("Producto no encontrado");
        return;
    }
    const prodCarrito = {
        id: producto.id,
        nombre: producto.title,
        precio: producto.price
    };
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push(prodCarrito);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarCarrito();
}