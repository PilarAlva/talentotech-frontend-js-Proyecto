/* Funciones de gestión de Local Storage */
const KEY = 'carrito';

export const obtenerStorage = () => {
   const carrito = localStorage.getItem(KEY);

   return JSON.parse(carrito) || [];
};

export const guardarStorage = (objCarrito) => {
   const carrito = JSON.stringify(objCarrito);

   localStorage.setItem(KEY, carrito);
};

export const eliminarStorage = () => {
   localStorage.removeItem(KEY);
};

export const cantidadProductosStorage = () => {
   const carrito = obtenerStorage();

   return carrito.length;
};
