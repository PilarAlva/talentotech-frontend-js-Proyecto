/* Presentación dinámica del archivo index.html */

import { agregarProductoAlCarrito } from './funcionesCarrito.js';

/* Muestra las tarjetas de Productos */
const muestraProductos = async () => {
   const contenedor = document.getElementById('cont-cards');

   try {
      const respuesta = await fetch('./data/productos.json');
      const data = await respuesta.json();

      data.forEach((producto) => {
         //1. Creación de Nodos + CSS
         const articulo = document.createElement('article');
         articulo.classList.add('card');

         const contImg = document.createElement('div');
         contImg.classList.add('card__img');
         const imgProd = document.createElement('img');

         const contCuerpo = document.createElement('div');
         contCuerpo.classList.add('card__cuerpo');
         const divCuerpoData = document.createElement('div');
         divCuerpoData.classList.add('card__cuerpo--datos');
         const nombreProd = document.createElement('p');
         const precioProd = document.createElement('p');
         const boton = document.createElement('button');
         boton.classList.add('btn-verde');

         //2. Asignación de contenido
         imgProd.src = '.' + producto.image;
         nombreProd.textContent = `${producto.title}`;
         precioProd.textContent = `Precio: $${producto.price}`;
         boton.textContent = 'Agregar al Carrito';

         //3. Agregado al DOM
         articulo.appendChild(contImg);
         contImg.appendChild(imgProd);
         articulo.appendChild(contCuerpo);
         divCuerpoData.append(nombreProd, precioProd);
         contCuerpo.append(divCuerpoData, boton);
         //Agregado al nodo padre
         contenedor.appendChild(articulo);

         boton.addEventListener('click', () => {
            agregarProductoAlCarrito(producto);
         });
      });
   } catch {
      const aviso = document.createElement('p');

      aviso.textContent('Error al cargar los productos. Inténtelo mas tarde.');

      contenedor.appendChild(aviso);
   }
};

muestraProductos();
