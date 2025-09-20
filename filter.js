const productos = [
    { id: 1, nombre: 'Laptop Gamer', precio: 1200, categoria: 'Electrónica', stock: 15 },
    { id: 2, nombre: 'Teclado Mecánico', precio: 150, categoria: 'Electrónica', stock: 30 },
    { id: 3, nombre: 'Silla de Oficina', precio: 250, categoria: 'Hogar', stock: 25 },
    { id: 4, nombre: 'Monitor 4K', precio: 400, categoria: 'Electrónica', stock: 10 },
    { id: 5, nombre: 'Libro de JavaScript', precio: 30, categoria: 'Libros', stock: 50 }
];

console.table(productos);

//  const filtraNombre = productos.filter(p => p.nombre === 'Electrónica').map(p => p.nombre);
//  const filtraCategoria = productos.filter(p => p.categoria === 'Electrónica').map(p => p.nombre);

// console.table(filtraCategoria);

function filtrarProductos() {
    // filter
    // const listaProductos = productos.map(p => `ID: ${p.id} | ${p.nombre} | $${p.precio} | Categoría: ${p.categoria} | Stock: ${p.stock}`).join("\n");

    const opcion = prompt("Filtrar productos por: nombre, precio o categoría")

    switch (opcion) {
        case "nombre":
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
            const cat = prompt("Ingrese categoria: ");
            // const productosElectronicos = listaProductos.filter(producto => producto.categoria === cat);

            const filtraCategoria = productos.filter(c => c.categoria === cat);
            // const verLista = filtraCategoria.map(p => `Nombre: ${p.nombre}`).join("\n");
            const verListaCategoria = filtraCategoria.map(c => `ID: ${c.id} | ${c.nombre} | $${c.precio} | Categoría: ${c.categoria} | Stock: ${c.stock}`).join("\n");
            console.table(filtraCategoria);
            console.table(verListaCategoria);

            alert(verListaCategoria);

            // for (let index = 0; index < filtraCategoria.length; index++) {
            //                     // filtraCategoria[index] + "\n";
            //                     alert(filtraCategoria[index] + "\n");
            // }

            // const filtraCategoria = productosElectronicos.map(producto => producto.nombre);

            // alert(productosElectronicos);
            // alert(nombresElectronicos);
            break;

        default:
            break;
    }
}

filtrarProductos();