// Script de arranque del modo de movimiento. Está aparte de motion.ts porque lo importa el layout (componente de servidor)
// y motion.ts usa hooks de React, que solo existen en el cliente.

export const MOTION_STORAGE_KEY = 'luabfr:motion';

/** Script que va en <head>. Debe mantenerse en una sola línea sin dependencias: corre antes de React. */
export const MOTION_INIT_SCRIPT = `(function(){try{var d=document.documentElement;d.classList.add('js-loading');setTimeout(function(){d.classList.remove('js-loading')},3500);var m=null;try{m=localStorage.getItem('${MOTION_STORAGE_KEY}')}catch(e){}if(m!=='full'&&m!=='reduced'){m=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full'}d.setAttribute('data-motion',m)}catch(e){document.documentElement.setAttribute('data-motion','reduced')}})()`;
