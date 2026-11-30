/* Presentación dinámica de CARRITO.HTML */

import { eliminarProductoCarrito, vaciarCarrito } from './funcionesCarrito.js';
import { cantidadProductosStorage, obtenerStorage } from './gestionStorage.js';
import { mensajeAlerta, mensajeNotificacion } from './ui.js';

const renderizadoDeProductos = () => {
   const contenedor = document.getElementById('cont-cards-carrito');
   const acciones = document.getElementById('carrito-acciones');

   contenedor.innerHTML = '';
   acciones.innerHTML = '';
   muestraProductosCarrito();
};

const muestraProductosCarrito = () => {
   const contenedor = document.getElementById('cont-cards-carrito');

   const productos = obtenerStorage();

   if (productos.length === 0) {
      const aviso = document.createElement('p');
      aviso.textContent = 'No se han agregado productos al Carrito.';

      contenedor.appendChild(aviso);

      const acciones = document.getElementById('carrito-acciones');
      acciones.innerHTML = '';
   } else {
      let precioAcumulado = 0;
      productos.forEach((prod, index) => {
         const tarjeta = document.createElement('div');
         tarjeta.classList.add('card');

         const divImg = document.createElement('div');
         divImg.classList.add('card__img');
         const img = document.createElement('img');
         img.src = '..' + prod.image;
         img.alt = prod.title;

         const divCuerpo = document.createElement('div');
         divCuerpo.classList.add('card__cuerpo');
         const divCuerpoDatos = document.createElement('div');
         divCuerpoDatos.classList.add('card__cuerpo--nom-elim');
         const nombreProd = document.createElement('p');
         const divEliminar = document.createElement('div');
         divEliminar.classList.add('eliminar-prod');
         const icon = document.createElement('i');
         icon.classList.add('fa-solid', 'fa-trash', 'fa-lg');
         const precio = document.createElement('p');
         precio.classList.add('card__cuerpo--precio');

         //Contenido de Tarjeta
         nombreProd.textContent = prod.title;
         precio.textContent = `$${prod.price}`;

         //Agregado al DOM
         divEliminar.appendChild(icon);
         divCuerpoDatos.append(nombreProd, divEliminar);
         divCuerpo.append(divCuerpoDatos, precio);
         divImg.appendChild(img);

         tarjeta.append(divImg, divCuerpo);
         contenedor.append(tarjeta);

         /* Eventos */
         divEliminar.addEventListener('click', () => {
            eliminarProductoCarrito(index);
            renderizadoDeProductos();
            return;
         });

         precioAcumulado += prod.price;
      });

      renderizarAcciones(precioAcumulado);
   }
};

/* ------ Acciones del Carrito ------ */
const renderizarAcciones = (precioAcumulado) => {
   const acciones = document.getElementById('carrito-acciones');

   const divVaciar = document.createElement('div');
   divVaciar.classList.add('btn-vaciar');
   const btnVaciar = document.createElement('button');
   btnVaciar.classList.add('btn-neutro');

   const linea = document.createElement('hr');

   const resumen = document.createElement('div');
   resumen.classList.add('resumen');
   const parrafo = document.createElement('p');
   const totalCompra = document.createElement('p');

   const btnComprar = document.createElement('button');
   btnComprar.classList.add('resumen__btn', 'btn-verde');

   //Contenido
   btnVaciar.textContent = 'Vaciar Carrito';
   parrafo.textContent = 'Total de su compra:';
   btnComprar.textContent = 'Comprar Carrito';
   totalCompra.textContent = `$${precioAcumulado}`;

   //Agregado al DOM
   divVaciar.append(btnVaciar);
   resumen.append(parrafo, totalCompra);

   acciones.append(divVaciar, linea, resumen, btnComprar);

   /* Eventos */
   btnVaciar.addEventListener('click', () => {
      vaciarCarrito();
      //mensajeAlerta('Usted a vaciado el carrito.');
      mensajeNotificacion('Usted ha vaciado el carrito');
      renderizadoDeProductos();
   });

   let cantidad = cantidadProductosStorage();
   btnComprar.addEventListener('click', () => {
      mensajeAlerta(`Ha comprado ${cantidad} productos. Usted ha pagado $${precioAcumulado}.`);
      vaciarCarrito();
      renderizadoDeProductos();
   });
};

document.addEventListener('DOMContentLoaded', () => {
   renderizadoDeProductos();
});
