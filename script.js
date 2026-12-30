const caja = document.getElementById('gestor');
const enlaces = caja.querySelectorAll('nav ul a');
const secciones = caja.querySelectorAll('.seccion');

enlaces.forEach(enlace => {
    enlace.addEventListener('click', (e) => {
        e.preventDefault(); // Evita que la página salte o recargue

        // 1. Quitar clase 'activo' de todos los enlaces y ponerla al clicado
        enlaces.forEach(item => item.classList.remove('activo'));
        enlace.classList.add('activo');

        // 2. Ocultar todas las secciones y mostrar solo la elegida
        const destino = enlace.getAttribute('data-target');
        secciones.forEach(sec => {
            sec.classList.toggle('visible', sec.id === destino);
        });
    });
});