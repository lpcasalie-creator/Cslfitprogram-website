function toggleProgram(el) {
    const isOpen = el.classList.contains('open');
    document.querySelectorAll('.program-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) el.classList.add('open');
  }

  function setProgMode(ev, btn, mode) {
    ev.stopPropagation();
    const item = btn.closest('.program-item');
    item.querySelectorAll('.prog-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
    item.querySelectorAll('.prog-mode-panel').forEach(p => p.style.display = (p.dataset.mode === mode ? '' : 'none'));
  }

  const nav = document.querySelector('nav');
  const navToggle = document.querySelector('.nav-toggle');

  function cerrarMenu() {
    nav.classList.remove('abierto');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
  }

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

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      cerrarMenu();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Aviso de la portada con fecha: pasado data-hero-hasta vuelve a un texto neutro.
  document.querySelectorAll('[data-hero-hasta]').forEach(a => {
    if (Date.now() > new Date(a.dataset.heroHasta + ':00-03:00')) a.lastChild.textContent = 'Merch CSL-FIT · Ver la colección →';
  });

  // Merch Drop 01. Para abrir la preventa: en <section id="merch"> poner
  // data-estado="abierta" y data-cierre="AAAA-MM-DDTHH:MM" (hora de Chile).
  (() => {
    const sec = document.getElementById('merch');
    if (!sec) return;
    const WA = 'https://wa.me/56977095712?text=';
    const PRECIO = 25000, PACK = 48000;
    const cierre = sec.dataset.cierre ? new Date(sec.dataset.cierre + ':00-03:00') : null;
    // Pasada la fecha de cierre, la página vuelve sola al modo lista de espera.
    const cerrada = cierre && Date.now() > cierre;
    const abierta = sec.dataset.estado === 'abierta' && !cerrada;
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
      if (hero) hero.lastChild.textContent = 'Preventa Road to Level 4 abierta' + (fechaTxt ? ' hasta el ' + fechaTxt : '') + ' →';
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
    } else if (cerrada) {
      sec.querySelector('[data-merch-titulo]').textContent = 'La preventa Road to Level 4 cerró el ' + fechaTxt + '.';
      sec.querySelector('[data-merch-texto]').textContent = 'Gracias a todos los que reservaron. Elige tu talla y súmate a la lista para la próxima producción.';
      const extra = sec.querySelector('.merch-road-extra');
      if (extra) extra.remove();
    }

    const aporte = sec.querySelector('[data-merch-aporte]');
    if (aporte) {
      aporte.href = WA + encodeURIComponent('Hola Luis, quiero hacer un aporte voluntario para tu curso CrossFit Level 4.');
      aporte.addEventListener('click', () => track('aporte_level4', 'Aporte voluntario Level 4', 0));
    }

    sec.querySelectorAll('.merch-card[data-modelo]').forEach(card => {
      // Talla: el select con data-talla, o el único select de la tarjeta.
      // Diseño opcional (crop top): select con data-variante, que además cambia la foto.
      const sel = card.querySelector('select[data-talla]') || card.querySelector('select:not([data-variante])');
      const variante = card.querySelector('select[data-variante]');
      const link = card.querySelector('.merch-reserve');
      if (!sel || !link) return;
      const prenda = card.dataset.prenda || 'la polera';
      const modelo = () => variante ? variante.value : card.dataset.modelo;
      const update = () => {
        const msg = abierta
          ? `Hola Luis, quiero reservar ${prenda} CSL-FIT ${modelo()} en talla ${sel.value} (preventa Road to Level 4).`
          : `Hola Luis, quiero estar en la lista de espera de ${prenda} CSL-FIT ${modelo()}, talla ${sel.value}. Avísame cuando abra la próxima preventa.`;
        link.href = WA + encodeURIComponent(msg);
      };
      sel.addEventListener('change', update);
      if (variante) variante.addEventListener('change', () => {
        const img = card.querySelector('[data-crop-img]');
        const src = variante.selectedOptions[0].dataset.img;
        if (img && src) img.src = src;
        update();
      });
      update();
      link.addEventListener('click', () => track(tipo, `${variante ? 'Crop ' : ''}${modelo()} · ${sel.value}`, PRECIO));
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
        ? 'Hola Luis, quiero reservar el pack de 2 (preventa Road to Level 4). Prendas, modelos y tallas: '
        : 'Hola Luis, quiero estar en la lista de espera del pack de 2. Prendas, modelos y tallas: ');
      pack.addEventListener('click', () => track(tipo, 'Pack de 2', PACK));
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
      const inscripcion = this.dataset.accion === 'inscripcion';
      if (window.gtag) {
        gtag('event', inscripcion ? 'inicio_inscripcion' : 'contacto_whatsapp', { programa: programa });
      }
      if (window.fbq) {
        if (inscripcion) fbq('track', 'InitiateCheckout', { content_name: programa });
        else fbq('track', 'Contact', { content_name: programa });
      }
    });
  });
