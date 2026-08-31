'use strict';

/*
 * Notas de seguridad de este archivo:
 * - Todo el contenido dinámico se inserta con textContent (nunca innerHTML
 *   con datos variables), así que aunque un dato viniera manipulado no
 *   podría inyectar HTML/JS en la página (mitiga XSS).
 * - Los formularios son de demostración: no envían nada a un backend real.
 *   Un backend real DEBE repetir toda esta validación en el servidor,
 *   porque cualquier validación en el navegador puede saltarse.
 * - Los campos "hp-*" son honeypots anti-bot: si vienen rellenos,
 *   se descarta el envío en silencio.
 */

(function () {
  const DESTINOS = [
    { emoji: '🏝️', nombre: 'Costa de Amalfi', pais: 'Italia', precio: 'desde 690 €' },
    { emoji: '🗻', nombre: 'Kioto', pais: 'Japón', precio: 'desde 1.190 €' },
    { emoji: '🏜️', nombre: 'Marrakech', pais: 'Marruecos', precio: 'desde 420 €' },
    { emoji: '🌋', nombre: 'Reikiavik', pais: 'Islandia', precio: 'desde 980 €' },
    { emoji: '🏛️', nombre: 'Atenas', pais: 'Grecia', precio: 'desde 350 €' },
    { emoji: '🌴', nombre: 'Bali', pais: 'Indonesia', precio: 'desde 1.050 €' },
  ];

  const TESTIMONIOS = [
    { texto: 'Itinerario perfecto y cero imprevistos. Repetiremos seguro.', quien: 'M. Fernández — Costa de Amalfi' },
    { texto: 'El soporte 24/7 se notó de verdad cuando perdimos un vuelo.', quien: 'J. Romero — Kioto' },
    { texto: 'Precio cerrado tal cual lo prometieron, sin sustos al llegar.', quien: 'A. Navarro — Marrakech' },
  ];

  function renderDestinos() {
    const grid = document.getElementById('destinos-grid');
    if (!grid) return;
    const frag = document.createDocumentFragment();

    DESTINOS.forEach((d) => {
      const card = document.createElement('article');
      card.className = 'dest-card';

      const thumb = document.createElement('div');
      thumb.className = 'thumb';
      thumb.setAttribute('aria-hidden', 'true');
      thumb.textContent = d.emoji;

      const body = document.createElement('div');
      body.className = 'body';

      const h3 = document.createElement('h3');
      h3.textContent = d.nombre;

      const pais = document.createElement('p');
      pais.textContent = d.pais;

      const precio = document.createElement('p');
      precio.className = 'price';
      precio.textContent = d.precio;

      body.append(h3, pais, precio);
      card.append(thumb, body);
      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  function renderTestimonios() {
    const grid = document.getElementById('testimonios-grid');
    if (!grid) return;
    const frag = document.createDocumentFragment();

    TESTIMONIOS.forEach((t) => {
      const card = document.createElement('article');
      card.className = 'testimonial';

      const p = document.createElement('p');
      p.textContent = `“${t.texto}”`;

      const who = document.createElement('p');
      who.className = 'who';
      who.textContent = t.quien;

      card.append(p, who);
      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  function setYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  // --- Validación de formularios (defensa en el cliente; NUNCA sustituye
  //     a la validación en servidor, solo mejora la experiencia) ---

  function showFeedback(el, message, ok) {
    el.textContent = message;
    el.classList.toggle('ok', ok);
    el.classList.toggle('error', !ok);
  }

  function isHoneypotFilled(form) {
    const hp = form.querySelector('.hp-field input');
    return !!(hp && hp.value.trim().length > 0);
  }

  function setupSearchForm() {
    const form = document.getElementById('search-form');
    const feedback = document.getElementById('search-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (isHoneypotFilled(form)) {
        // Bot detectado: no damos pistas, simplemente no continuamos.
        return;
      }

      if (!form.checkValidity()) {
        showFeedback(feedback, 'Revisa los campos marcados: hay datos obligatorios o con formato incorrecto.', false);
        form.reportValidity();
        return;
      }

      const salida = new Date(form.salida.value);
      const regreso = new Date(form.regreso.value);
      if (regreso < salida) {
        showFeedback(feedback, 'La fecha de regreso no puede ser anterior a la de salida.', false);
        return;
      }

      const destino = form.destino.value.trim();
      showFeedback(feedback, `Buscando opciones para ${destino}… (demostración, sin backend real)`, true);
      form.reset();
    });
  }

  function setupContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('contact-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (isHoneypotFilled(form)) {
        return;
      }

      if (!form.checkValidity()) {
        showFeedback(feedback, 'Revisa el nombre, el correo y el mensaje antes de enviar.', false);
        form.reportValidity();
        return;
      }

      showFeedback(feedback, 'Mensaje validado correctamente. (Demostración: no se ha enviado a ningún servidor.)', true);
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderDestinos();
    renderTestimonios();
    setYear();
    setupSearchForm();
    setupContactForm();
  });
})();
