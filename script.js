// a. Crear un array productos con al menos 5 productos. Cada producto debe ser
// un objeto con las propiedades: id, nombre, precio y stock

let opcion;
let continuar;

// const productos = [
//     { id: 1, nombre: 'Laptop Gamer', precio: 1200, categoria: 'Electrónica', stock: 15 },
//     { id: 2, nombre: 'Teclado Mecánico', precio: 150, categoria: 'Electrónica', stock: 30 },
//     { id: 3, nombre: 'Silla de Oficina', precio: 250, categoria: 'Hogar', stock: 25 },
//     { id: 4, nombre: 'Monitor 4K', precio: 400, categoria: 'Electrónica', stock: 10 },
//     { id: 5, nombre: 'Libro de JavaScript', precio: 30, categoria: 'Libros', stock: 50 }
// ];

const productos = [
    { id: 1, nombre: 'Laptop Gamer', precio: 1200, categoria: 'Electrónica', stock: 15 },
    { id: 2, nombre: 'Teclado Mecánico', precio: 150, categoria: 'Electrónica', stock: 30 },
    { id: 3, nombre: 'Silla de Oficina', precio: 250, categoria: 'Hogar', stock: 25 },
    { id: 4, nombre: 'Monitor 4K', precio: 400, categoria: 'Electrónica', stock: 10 },
    { id: 5, nombre: 'Libro de JavaScript', precio: 30, categoria: 'Libros', stock: 50 },
    { id: 6, nombre: 'Auriculares Bluetooth', precio: 150, categoria: 'Electrónica', stock: 20 },
    { id: 7, nombre: 'Mouse Inalámbrico', precio: 30, categoria: 'Electrónica', stock: 40 },
    { id: 8, nombre: 'Escritorio Gamer', precio: 250, categoria: 'Hogar', stock: 12 },
    { id: 9, nombre: 'Lámpara LED', precio: 30, categoria: 'Hogar', stock: 60 },
    { id: 10, nombre: 'Libro de Python', precio: 30, categoria: 'Libros', stock: 35 },
    { id: 11, nombre: 'Laptop Gamer', precio: 1400, categoria: 'Electrónica', stock: 8 },
    { id: 12, nombre: 'Laptop Gamer', precio: 1200, categoria: 'Hogar', stock: 5 },
    { id: 13, nombre: 'Tablet Android', precio: 400, categoria: 'Electrónica', stock: 18 },
    { id: 14, nombre: 'Impresora Multifunción', precio: 400, categoria: 'Oficina', stock: 7 },
];


console.table(productos);

// b. Crear un array carrito vacío que guardará los productos seleccionados por el
// usuario

let carrito = [];

// c. Crear funciones que permitan:

// a. Agregar productos al carrito verificando stock(if).

function agregarProductos() {

    const listaProductos = productos.map(p => `ID: ${p.id} | ${p.nombre} | $${p.precio} | Categoría: ${p.categoria} | Stock: ${p.stock}`).join("\n");
    // Mostrar en un prompt
    const opcion = prompt("Lista de productos:\n\n" + listaProductos + "\n\nIngresá el ID del producto que querés comprar:");
    const producto = productos.findIndex(p => p.id == opcion);

    if (producto != undefined) {
        carrito.push(productos[producto]);
        // carrito.push(productos[producto].id);
        // carrito.push(productos[producto].nombre);
        // carrito.push(productos[producto].precio);
        // carrito.push(productos[producto].categoria);

        productos[producto].stock = productos[producto].stock - 1;
        mostrarProductosCarrito();
    } else {
        alert("No hay producto");
    }

    // Mostrar qué eligió el usuario
    // alert("Elegiste el producto con ID: " + opcion);

}

// b. Eliminar el último producto agregado (pop()).

function eliminarUltimoProductoAgregado() {
    mostrarProductosCarrito();
    carrito.pop();
    mostrarProductosCarrito();
}

// c. Mostrar productos y carrito usando forEach().

function mostrarProductosCarrito() {
    const listaProductos = productos.map(p => `ID: ${p.id} | ${p.nombre} | $${p.precio} | Categoría: ${p.categoria} | Stock: ${p.stock}`).join("\n");
    const listaCarrito = carrito.map(c => `ID: ${c.id} | ${c.nombre} | $${c.precio} | Categoría: ${c.categoria}`).join("\n");

    // Mostrar en un prompt
    alert("Lista de productos:\n\n" + listaProductos);

    alert("Carrito:\n\n" + listaCarrito);

    // Mostrar qué eligió el usuario
    alert("Elegiste el producto con ID: " + opcion);

}

// d. Calcular el total a pagar usando reduce().

function calcularTotalPagar() {
    const valorTotalInventario = carrito.reduce((acumulador, producto) => {
        // const valorDelProducto = producto.precio + acumulador;
        return acumulador + producto.precio;
    }, 0);

    alert(`El valor total a pagar es: $${valorTotalInventario}`);
    // Resultado: El valor total del inventario es: $28750 
    // (1200*15 + 150*30 + 250*25 + 400*10 + 30*50)
}

// e. Filtrar productos según stock usando switch-case.

function filtrarProductos() {

    const listaProductos = productos.map(p => `ID: ${p.id} | ${p.nombre} | $${p.precio} | Categoría: ${p.categoria} | Stock: ${p.stock}`).join("\n");

    const opcion = prompt("Filtrar productos por: nombre, precio o categoría")

    switch (opcion) {
        case "nombre":
            // const nom = prompt("Ingrese nombre: ");
            // const p = listaProductos.filter(n => n.nombre == nom);
            // alert(p);
            const nom = prompt("Ingrese nombre: ");
            console.log(nom);
            const filtraNombre = productos.filter(n => n.nombre === nom);
           
            const verListaNombre = filtraNombre.map(n => `ID: ${n.id} | ${n.nombre} | $${n.precio} | Stock: ${n.stock}`).join("\n");

            alert(verListaNombre);
            break;
        case "precio":
            const precio = parseInt(prompt("Ingrese precio: "));

            const filtraPrecio = productos.filter(p=> p.precio === precio);

            const verListaPrecio = filtraPrecio.map(p => `ID: ${p.id} | ${p.nombre} | $${p.precio} | Categoría: ${p.categoria} | Stock: ${p.stock}`).join("\n");

            console.table(verListaPrecio);
            alert(verListaPrecio);

            break;
        case "categoría":
            // const cat = prompt("Ingrese categoria: ");
            // const productosElectronicos = listaProductos.filter(producto => producto.categoria === cat);
            // // const filtraCategoria = productosElectronicos.map(producto => producto.nombre);

            // alert(productosElectronicos);
            // // alert(nombresElectronicos);
            const cat = prompt("Ingrese categoria: ");
            // const productosElectronicos = listaProductos.filter(producto => producto.categoria === cat);

            const filtraCategoria = productos.filter(c => c.categoria === cat);
            // const verLista = filtraCategoria.map(p => `Nombre: ${p.nombre}`).join("\n");
            const verListaCategoria = filtraCategoria.map(c => `ID: ${c.id} | ${c.nombre} | $${c.precio} | Categoría: ${c.categoria} | Stock: ${c.stock}`).join("\n");
            console.table(filtraCategoria);
            console.table(verListaCategoria);

            alert(verListaCategoria);
            break;

        default:
            break;
    }
}

// d. Implementar un bucle do-while que permita al usuario comprar varios
// productos hasta que decida terminar.



do {
    const listaProductos = productos.map(p => `ID: ${p.id} | ${p.nombre} | $${p.precio} | Categoría: ${p.categoria} | Stock: ${p.stock}`).join("\n");

    menu =
        "****************************************************\n" +
        "******************** MENU ************************\n" +
        "****************************************************\n" +
        "**** 1) Mostrar Productos / Carrito.                 ****\n" +
        "**** 2) Agregar Productos al Carrito.               ****\n" +
        "**** 3) Eliminar el último producto agregado. ****\n" +
        "**** 4) Calcular el total a pagar.                       ****\n" +
        "**** 5) Filtrar productos.                                  ****\n" +
        "*********** Elija una opción del menú: ***********";

    // alert(menu);

    // Mostrar en un prompt
    // const opcion = prompt("Lista de productos:\n\n" + listaProductos + "\n\nIngresá el ID del producto que querés comprar:");

    // Mostrar qué eligió el usuario
    // alert("Elegiste el producto con ID: " + opcion);

    const opcion = prompt(menu);

    switch (opcion) {

        case "1":
            mostrarProductosCarrito();
            break;

        case "2":
            agregarProductos();
            break;

        case "3":
            eliminarUltimoProductoAgregado();
            break;

        case "4":
            calcularTotalPagar();
            break;

        case "5":
            filtrarProductos();
            break;

        default:
            break;
    }

    continuar = prompt("¿Desea comprar otro producto? (s/n):");


    // } while (opcion != "n" || opcion != "no"  || opcion != "N" || opcion != "NO");
} while ((continuar != "n"));

// e. Utilizar correctamente const y let según el ámbito y la necesidad de modificar
// valores.



// f. Usar console.log() para mostrar por consola y herramientas de desarrollo el
// movimiento de stock.



// g. Usar prompt () para ingresar valores y verificarlos según lógica, y alert() como
// pequeña interacción con el usuario.



// h. NO USAR nada de DOM, en esta oportunidad no integraremos, si en una
// segunda versión.



// i. UNA MEJORA puede ser que todos los resultados se muestran mediante alert() y se
// puede ver el flujo completo del carrito.