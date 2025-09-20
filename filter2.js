const productos = [
    { id: 1, nombre: 'Laptop Gamer', precio: 1200, categoria: 'Electrónica', stock: 15 },
    { id: 2, nombre: 'Teclado Mecánico', precio: 150, categoria: 'Electrónica', stock: 30 },
    { id: 3, nombre: 'Silla de Oficina', precio: 250, categoria: 'Hogar', stock: 25 },
    { id: 4, nombre: 'Monitor 4K', precio: 400, categoria: 'Electrónica', stock: 10 },
    { id: 5, nombre: 'Libro de JavaScript', precio: 30, categoria: 'Libros', stock: 50 }
];

const categoria = "Electrónica"; // 🔹 acá podés cambiar la categoría

let filtrados = productos.filter(p => p.categoria === categoria);

if (filtrados.length > 0) {
    let texto = filtrados.map(p => 
      `ID: ${p.id}\nNombre: ${p.nombre}\nPrecio: $${p.precio}\nStock: ${p.stock}`
    ).join("\n\n");
    
    alert(`Productos en categoría: ${categoria}\n\n${texto}`);
} else {
    alert(`No hay productos en la categoría: ${categoria}`);
}
