/* script.js
   - Toggle menú responsive (aria-expanded + .open)
   - Rellena todos los spans de año (id que empiecen por "year")
   - Validación básica y feedback del formulario #contact-form
   - Cierra el menú en móvil cuando se selecciona un link
   - Scroll suave para enlaces internos
*/

/* ========== UTILIDADES ========== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ========== MENÚ RESPONSIVE ========== */
(function menuToggle() {
  const toggle = $('.nav-toggle');
  // Soporta HTML donde el ul puede tener id="nav-list" o varios navs por página
  const navList = $('#nav-list');

  if (!toggle || !navList) return;

  toggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    // Actualizamos aria-expanded en el botón
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Cerrar el menú si se hace click en un enlace del menú (móvil)
  navList.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.tagName === 'A' && navList.classList.contains('open')) {
      navList.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ========== AÑO AUTOMÁTICO ========== */
(function fillYear() {
  const year = new Date().getFullYear().toString();
  // Selecciona cualquier id que empiece por "year" (year, year-2, year-4...)
  $$('[id^="year"]').forEach(span => { span.textContent = year; });
})();

/* ========== SCROLL SUAVE PARA ENLACES INTERNOS ========== */
(function smoothScroll() {
  // Selecciona enlaces con hash que apuntan dentro de la misma página
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href === '#' || href === '#!') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

/* ========== FORMULARIO DE CONTACTO ========== */
(function contactFormHandler() {
  const form = $('#contact-form');
  const feedback = $('#form-feedback');

  if (!form) return;

  // Helper simple para mostrar mensajes
  function showFeedback(msg, isError = false) {
    if (!feedback) {
      // Si no hay elemento #form-feedback, usa alert como fallback (no ideal)
      if (isError) alert('Error: ' + msg);
      else alert(msg);
      return;
    }
    feedback.textContent = msg;
    feedback.style.color = isError ? '#b91c1c' : '#065f46'; // rojo / verde (tailwind-like)
    // opcional: remove after some time
    if (!isError) setTimeout(() => (feedback.textContent = ''), 4500);
  }

  // RegExp simple para validar correo
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Recolectamos valores (si no existen, undefined)
    const name = form.elements['name'] ? form.elements['name'].value.trim() : '';
    const email = form.elements['email'] ? form.elements['email'].value.trim() : '';
    const program = form.elements['program'] ? form.elements['program'].value : '';
    const message = form.elements['message'] ? form.elements['message'].value.trim() : '';

    // Validación básica
    if (!name || !email || !program || !message) {
      showFeedback('Por favor completa todos los campos requeridos.', true);
      return;
    }

    if (!emailRe.test(email)) {
      showFeedback('Por favor ingresa un correo válido.', true);
      return;
    }

    // Mostrar "enviando..."
    showFeedback('Enviando...', false);

    // Simulación de envío (en producción: fetch() a tu backend)
    // Aquí simulamos un delay y luego éxito
    setTimeout(() => {
      showFeedback('¡Gracias! Tu mensaje ha sido enviado. Te contactaremos pronto.');
      form.reset();
    }, 900);
  });

  // Mejora UX: validación en tiempo real (opcional, ligera)
  // Cambia el borde en focus / invalid
  ['name', 'email', 'program', 'message'].forEach(name => {
    const el = form.elements[name];
    if (!el) return;
    el.addEventListener('input', () => {
      if (el.checkValidity && !el.checkValidity()) el.style.borderColor = '#b91c1c';
      else el.style.borderColor = '';
      if (name === 'email') {
        if (el.value && !emailRe.test(el.value)) el.style.borderColor = '#b91c1c';
        else el.style.borderColor = '';
      }
    });
  });
})();

/* ========== OPCIONAL: Limpieza en SPA o Navegación - mantiene focus correcto ========== */
(function accessibilityEnhancements() {
  // Cuando se cambia el hash, movemos el foco al elemento objetivo para accesibilidad
  window.addEventListener('hashchange', () => {
    const id = location.hash.replace('#', '');
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute('tabindex', '-1'); // para poder focusear elementos no-focusables
    el.focus({ preventScroll: true });
  }, false);
})();
