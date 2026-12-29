// ── Acordeón de programas ──
  // La fila de cada programa es un <button> con aria-expanded. Antes era un
  // <div onclick>: no se alcanzaba con Tab, así que quien no usa mouse no
  // podía abrir ningún panel y nunca veía el precio ni el botón de WhatsApp.
  document.querySelectorAll('.prog-head').forEach(cabecera => {
    cabecera.addEventListener('click', () => {
      const item = cabecera.closest('.program-item');
      const abierto = item.classList.contains('open');
      document.querySelectorAll('.program-item').forEach(i => {
        i.classList.remove('open');
        const c = i.querySelector('.prog-head');
        if (c) c.setAttribute('aria-expanded', 'false');
      });
      if (!abierto) {
        item.classList.add('open');
        cabecera.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Presencial / Online dentro del 1:1.
  document.querySelectorAll('.prog-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.program-item');
      item.querySelectorAll('.prog-mode-btn').forEach(b => {
        const activo = b === btn;
        b.classList.toggle('active', activo);
        b.setAttribute('aria-pressed', String(activo));
      });
      item.querySelectorAll('.prog-mode-panel').forEach(p => {
        p.style.display = (p.dataset.mode === btn.dataset.modo ? '' : 'none');
      });
    });
  });

  const nav = document.querySelector('nav');
  const navToggle = document.querySelector('.nav-toggle');

  // Páginas como /testimonios/, /gracias.html o la 404 no llevan menú.
  // Sin estas guardas, el script se cae ahí y deja de ejecutarse todo lo que
  // viene después, incluida la medición de clics.
  function cerrarMenu() {
    if (!nav || !navToggle) return;
    nav.classList.remove('abierto');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      const abierto = nav.classList.toggle('abierto');
      navToggle.setAttribute('aria-expanded', String(abierto));
      navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('abierto')) {
        cerrarMenu();
        navToggle.focus();
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      cerrarMenu();
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      // El CSS respeta "reducir movimiento", pero scrollIntoView no lo mira:
      // hay que preguntárselo aquí o el salto suave se hace igual.
      const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth', block: 'start' });
      // Sin esto el teclado sigue donde estaba: la página se mueve pero el
      // siguiente Tab vuelve al menú en vez de continuar en el destino.
      if (target.hasAttribute('tabindex')) target.focus({ preventScroll: true });
    });
  });

  // Merch Drop 01. Para abrir la preventa: en <section id="merch"> poner
  // data-estado="abierta" y data-cierre="AAAA-MM-DDTHH:MM" (hora de Chile).
  (() => {
    const sec = document.getElementById('merch');
    if (!sec) return;
    const WA = 'https://wa.me/56977095712?text=';
    const PRECIO = 22990, PACK = 44990;
    const abierta = sec.dataset.estado === 'abierta';
    const cierre = sec.dataset.cierre ? new Date(sec.dataset.cierre + ':00-03:00') : null;
    const fechaTxt = cierre ? cierre.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Santiago' }) : '';
    const track = (tipo, item, valor) => {
      if (window.gtag) gtag('event', 'generate_lead', { lead_type: tipo, item_name: item, value: valor, currency: 'CLP' });
      if (window.fbq) fbq('track', 'Lead', { content_name: item, content_category: tipo, value: valor, currency: 'CLP' });
    };
    const tipo = abierta ? 'reserva_polera' : 'lista_espera_polera';

    if (abierta) {
      const t = sec.querySelector('[data-merch-titulo]');
      const x = sec.querySelector('[data-merch-texto]');
      t.textContent = 'Preventa abierta' + (fechaTxt ? ' hasta el ' + fechaTxt + '.' : '.');
      x.innerHTML = 'Se produce solo lo que se reserva. Elige tu talla y te confirmo pago y entrega por WhatsApp.' + (cierre ? ' <span class="merch-countdown" data-merch-countdown></span>' : '');
      sec.querySelectorAll('.merch-tag').forEach(el => el.textContent = 'Preventa');
      sec.querySelectorAll('.merch-reserve, [data-merch-pack]').forEach(el => el.textContent = 'Reservar por WhatsApp →');
      const hero = document.querySelector('[data-hero-drop]');
      if (hero) hero.lastChild.textContent = 'Preventa Skull & Bones abierta' + (fechaTxt ? ' hasta el ' + fechaTxt : '') + ' →';
      const cd = sec.querySelector('[data-merch-countdown]');
      if (cd) {
        const tick = () => {
          const ms = cierre - Date.now();
          if (ms <= 0) { cd.textContent = 'Preventa cerrada.'; return; }
          const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
          cd.textContent = `Quedan ${d} d ${h} h ${m} min.`;
        };
        tick(); setInterval(tick, 30000);
      }
    }

    sec.querySelectorAll('.merch-card[data-modelo]').forEach(card => {
      const sel = card.querySelector('select');
      const link = card.querySelector('.merch-reserve');
      if (!sel || !link) return;
      const modelo = card.dataset.modelo;
      // Cada prenda se nombra por lo que es: por defecto polera, pero la
      // Skull & Bones de corte femenino es musculosa.
      const prenda = card.dataset.prenda || 'polera';
      const update = () => {
        const msg = abierta
          ? `Hola Luis, quiero reservar la ${prenda} CSL-FIT ${modelo} en talla ${sel.value} (preventa Drop 01).`
          : `Hola Luis, quiero estar en la lista de espera de la ${prenda} CSL-FIT ${modelo}, talla ${sel.value}. Avísame cuando abra la preventa del Drop 01.`;
        link.href = WA + encodeURIComponent(msg);
      };
      sel.addEventListener('change', update);
      update();
      link.addEventListener('click', () => track(tipo, `${modelo}${card.dataset.prenda ? ' ' + card.dataset.prenda : ''} · ${sel.value}`, PRECIO));
    });

    sec.querySelectorAll('.merch-cap[data-cap]').forEach(card => {
      const link = card.querySelector('.merch-cap-cta'); const modelo = card.dataset.cap;
      link.href = WA + encodeURIComponent(`Hola Luis, quiero estar en la lista de espera del jockey ${modelo}. Avísame cuando salga.`);
      link.addEventListener('click', () => {
        if (window.gtag) gtag('event', 'generate_lead', { lead_type: 'lista_espera_jockey', item_name: 'Jockey ' + modelo });
        if (window.fbq) fbq('track', 'Lead', { content_name: 'Jockey ' + modelo, content_category: 'lista_espera_jockey' });
      });
    });

    sec.querySelectorAll('.merch-cap[data-parche]').forEach(card => {
      const link = card.querySelector('.merch-cap-cta'); const modelo = card.dataset.parche;
      link.href = WA + encodeURIComponent(`Hola Luis, quiero estar en la lista de espera del parche ${modelo}. Avísame cuando salga.`);
      link.addEventListener('click', () => {
        if (window.gtag) gtag('event', 'generate_lead', { lead_type: 'lista_espera_parche', item_name: 'Parche ' + modelo });
        if (window.fbq) fbq('track', 'Lead', { content_name: 'Parche ' + modelo, content_category: 'lista_espera_parche' });
      });
    });

    sec.querySelectorAll('.merch-cap[data-crystal]').forEach(card => {
      const link = card.querySelector('.merch-cap-cta'); const color = card.dataset.crystal;
      link.href = WA + encodeURIComponent(`Hola Luis, quiero estar en la lista de espera de la Skull & Bones Crystal Dye en ${color.toLowerCase()}. Mi talla: `);
      link.addEventListener('click', () => {
        if (window.gtag) gtag('event', 'generate_lead', { lead_type: 'lista_espera_crystal', item_name: 'Polera Skull & Bones Crystal Dye ' + color });
        if (window.fbq) fbq('track', 'Lead', { content_name: 'Polera Skull & Bones Crystal Dye ' + color, content_category: 'lista_espera_crystal' });
      });
    });

    sec.querySelectorAll('.merch-cap[data-polera]').forEach(card => {
      const link = card.querySelector('.merch-cap-cta'); const modelo = card.dataset.polera;
      link.href = WA + encodeURIComponent('linea' in card.dataset
        ? `Hola Luis, quiero estar en la lista de espera de la línea ${modelo} (Drop 02). Me interesa: polera / musculosa / jockey / parche (deja las que quieras).`
        : `Hola Luis, quiero estar en la lista de espera de la polera ${modelo} (${card.dataset.drop || 'Drop 02'}). Avísame cuando salga.`);
      const tipo = card.dataset.drop ? 'lista_espera_mas_adelante' : 'lista_espera_drop02';
      link.addEventListener('click', () => {
        if (window.gtag) gtag('event', 'generate_lead', { lead_type: tipo, item_name: 'Polera ' + modelo });
        if (window.fbq) fbq('track', 'Lead', { content_name: 'Polera ' + modelo, content_category: tipo });
      });
    });

    const pack = sec.querySelector('[data-merch-pack]');
    if (pack) {
      pack.href = WA + encodeURIComponent(abierta
        ? 'Hola Luis, quiero reservar el pack de 2 poleras Skull & Bones (preventa Drop 01). Tallas: '
        : 'Hola Luis, quiero estar en la lista de espera del pack de 2 poleras Skull & Bones (Drop 01). Tallas: ');
      pack.addEventListener('click', () => track(tipo, 'Pack 2 poleras', PACK));
    }
  })();

  // El precio anticipado desaparece solo el día que vence, para que la web
  // no siga ofreciendo un descuento que ya no existe.
  document.querySelectorAll('[data-early-hasta]').forEach(caja => {
    const limite = new Date(caja.dataset.earlyHasta + 'T23:59:59');
    if (isNaN(limite) || new Date() <= limite) return;
    const fila = caja.querySelector('.cp-early');
    if (fila) fila.remove();
    const etiqueta = caja.querySelector('.cp-normal');
    if (etiqueta) etiqueta.textContent = 'Valor';
  });

  // Dos tipos de clic: abrir conversación o empezar una inscripción.
  // Se miden por separado; contarlos juntos ensucia el dato de contactos.
  document.querySelectorAll('a[data-programa]').forEach(link => {
    link.addEventListener('click', function() {
      const programa = this.dataset.programa;
      const accion = this.dataset.accion;
      // Tres acciones distintas, no dos. "app" es entrar a la Training App:
      // no es una consulta por WhatsApp ni el inicio de una compra, y
      // contarla como cualquiera de las dos ensuciaba ese número.
      if (window.gtag) {
        gtag('event',
          accion === 'inscripcion' ? 'inicio_inscripcion' :
          accion === 'app'         ? 'abrir_app' :
                                     'contacto_whatsapp',
          { programa: programa });
      }
      if (window.fbq) {
        if (accion === 'inscripcion') fbq('track', 'InitiateCheckout', { content_name: programa });
        else if (accion === 'app')    fbq('track', 'ViewContent', { content_name: programa });
        else                          fbq('track', 'Contact', { content_name: programa });
      }
    });
  });

  // El año del pie de página se pone solo. Estaba escrito a mano en las seis
  // páginas y el 1 de enero quedaba viejo. El 2026 del HTML queda de respaldo
  // por si el navegador no corre JavaScript.
  document.querySelectorAll('[data-anio]').forEach(e => {
    e.textContent = String(new Date().getFullYear());
  });
