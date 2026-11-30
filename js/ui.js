/* Funciones vinculadas a mejorar la Experiencia de Usuario */

export const mensajeAlerta = (texto) => {
   alert(texto);
};

export const mensajeNotificacion = (msj) => {
   const divContenedor = document.createElement('div');
   divContenedor.classList.add('notificacion');
   const icono = document.createElement('i');
   icono.classList.add('fa-solid', 'fa-circle-check', 'fa-2xl');
   icono.style.color = 'rgb(68, 174, 142)';
   const mensaje = document.createElement('p');
   mensaje.textContent = msj;

   divContenedor.append(icono, mensaje);
   document.body.appendChild(divContenedor);

   divContenedor.classList.add('activa');

   setTimeout(() => {
      divContenedor.classList.remove('activa');
   }, 4000);
};
