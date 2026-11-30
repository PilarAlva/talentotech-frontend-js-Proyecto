/* Lógica del carrito */

import { eliminarStorage, guardarStorage, obtenerStorage } from './gestionStorage.js';
import { mensajeAlerta, mensajeNotificacion } from './ui.js';

export const agregarProductoAlCarrito = (producto) => {
   //1. Guardar en Local Strage
   const carrito = obtenerStorage();

   carrito.push(producto);
   guardarStorage(carrito);

   //2. Anunciar que se agregó el producto.
   //mensajeAlerta('Producto Agregado al Carrito!');
   mensajeNotificacion('Producto Agregado al Carrito!');
};

export const vaciarCarrito = () => {
   eliminarStorage();
};

export const eliminarProductoCarrito = (index) => {
   const carrito = obtenerStorage();

   carrito.splice(index, 1);
   guardarStorage(carrito);
   //mensajeAlerta('Producto Eliminado!');
   mensajeNotificacion('Usted ha eliminado un producto del carrito');
};
