# Lanzamiento Drop 01 — Poleras CSL-FIT

**Oferta**

| | Precio |
|---|---|
| Polera, precio preventa | **$22.990** |
| Polera, precio regular (después del cierre) | $26.990 |
| Pack 2 poleras (modelos a elección) | **$44.990** (ahorras $8.990 frente al precio regular) |
| Polera de regalo | Al contratar 3 meses de cualquier plan mensual: 1:1 Personal Training, Weightlifting Focus o CSL-Fit Program |
| Sticker CSL | De regalo con cada polera |

**Entrega:** retiro sin costo en el box, o envío a todo Chile por courier, por pagar.

**Link para todo:** `cslfitprogram.com/poleras`. Ponlo en la bio, en los stickers de link y en WhatsApp. Al compartirlo muestra la imagen de las poleras y lleva directo a la sección. Las visitas quedan registradas en Google Analytics con la campaña `drop01`.

**Piezas**
- `post/`: carrusel de 7 láminas, 1080×1350. Súbelas en orden.
- `stories/`: 8 stories, 1080×1920. La 06 es la guía de tallas: déjala en una historia destacada "Merch".
- `og/poleras-og.png`: la imagen que aparece al compartir el link. Ya está cargada en la web.
- `post-linea/`: carrusel "Merch CSL" de 4 láminas (portada, jockeys, parches, cómo sumarse a la lista). Para jockeys y parches.
- `stories/08-jockeys-lista-de-espera` y `stories/09-parches-lista-de-espera`: lista de espera de jockeys y parches.

- `destacadas/`: portadas para las historias destacadas: `merch`, `tallas`, `programas` y `clientes`. Al crear la destacada, toca "Editar portada" y elige la imagen; Instagram usa el círculo del centro. Sube a "Clientes" las fotos que te manden los compradores (la tarjeta de la bolsa les pide etiquetarte).

Las imágenes de jockeys salen de tus mockups y las de parches son el diseño: no son fotos del producto. Cuando lleguen las muestras, reemplázalas por fotos reales.

Cuando tengas fotos reales del box, reemplaza las láminas 2 a 5 por fotos de atletas entrenando con cada polera, o agrégalas al final.

---

## Cómo se cambia la web de "lista de espera" a "preventa abierta"

En `index.html`, en la línea `<section id="merch" data-estado="pronto" data-cierre="">`, cambia:

```html
<section id="merch" data-estado="abierta" data-cierre="2026-12-18T23:59">
```

La fecha va con la hora de Chile. Con eso, la web cambia sola: aparece "Preventa abierta hasta el [fecha]" con cuenta regresiva, la etiqueta "Preventa" en las tarjetas y los botones "Reservar por WhatsApp". Si me pasas la fecha, lo dejo listo.

---

## Calendario

El **día 0** es el día en que abres la preventa. Antes de esa fecha debes tener la cotización cerrada y la muestra en mano.

| Día | Pieza | Acción |
|---|---|---|
| Desde hoy | Story `00-lista-de-espera` | Sticker **link** a `cslfitprogram.com/poleras`. Repítela 2 o 3 veces por semana hasta el día 0 |
| −3 | Story `01-teaser` | Sticker **cuenta regresiva** "Drop 01" con la fecha del día 0 |
| −2 | Story `02-encuesta` | Sticker **quiz** A / B / C / D |
| −1 | Story con la muestra en mano (foto tuya) | Texto: "Llegó la muestra 👀 Mañana abre la preventa" |
| 0 | **Solo lista de espera y alumnos** | Mensaje de acceso anticipado (abajo). 24 horas antes que el público |
| 1 | **Post carrusel** + story `03-preventa-abierta` | Sticker link. Comparte el post en stories y fíjalo en tu perfil |
| 2 | Story `07-pack-y-regalo` | Sticker link |
| 2 | Story `06-guia-tallas` | Súbela también a la destacada "Merch" |
| 3 en adelante | Una story diaria con foto de atleta usando la polera, y `04-detalle-skull` un día | Sticker link en cada una |
| Cierre −2 | Story `05-ultimos-dias` | Sticker link + cuenta regresiva al cierre |
| Cierre | Story "Cerró la preventa. Gracias 🙌" | Al día siguiente la web pasa a $26.990 o se cierra |
| Entrega | Fotos de alumnos con su polera (repost) | Pide foto a cada comprador. Ese carrusel es la publicidad del Drop 02 |

**Venta presencial:** lleva las muestras a clases y clínicas para que se prueben la talla.

---

## Caption del post (carrusel)

> **Drop 01. Solo en preventa.**
>
> Cuatro modelos de poleras CSL-FIT. Se produce solo lo que se reserva:
>
> ▪️ Skull & Bones: el origen, Est. 2012. Negro acid wash, frente + espalda
> ▪️ Classic Lime: CSL-FIT con las franjas de la marca, CSL Program en la espalda
> ▪️ Se gana desde el inicio: verde oliva, la frase de la casa en la espalda
> ▪️ Train Like a Champion: azul marino, sello CSL Program al pecho y en la espalda
>
> $22.990 en preventa (después $26.990) · Pack 2 poleras $44.990 · Tallas S a XXL · Retiro en el box o envío a todo Chile
>
> Y si contratas 3 meses de cualquier plan, la polera va de regalo.
>
> Para reservar: link en la bio, eliges modelo y talla, y me escribes directo por WhatsApp.
>
> Guarda este post para no perderlo 📌
>
> ¿Cuál te llevas: A, B, C o D? 👇
>
> #CSLFIT #CrossFit #Weightlifting #HYROX #Halterofilia #CrossFitChile #Merch

---

## Textos para stories (si quieres agregar texto encima)

- **Lista de espera:** "Súmate a la lista de espera del Drop 01: 24 horas de acceso anticipado al precio de preventa. Link aquí ⬇️"
- **Teaser:** "Algo viene. Activa el recordatorio."
- **Encuesta:** "Tú eliges: ¿cuál te llevas?" (quiz A Skull & Bones · B Classic Lime · C Se gana desde el inicio · D Train Like a Champion)
- **Preventa abierta:** "Abrió la preventa del Drop 01 a $22.990. Se produce solo lo reservado. Link aquí ⬇️"
- **Pack y regalo:** "Dos poleras por $44.990. Y si entrenas conmigo 3 meses, una va de regalo."
- **Detalle Skull:** "CSL nació en 2012. Esta polera lo lleva en la espalda."
- **Últimos días:** "Quedan 2 días de preventa. Después sube a $26.990."

---

## Jockeys y parches (lista de espera)

Todavía sin precio: las piezas dicen "Próximamente" y llevan a la lista de espera de la web.

| Cuándo | Pieza | Acción |
|---|---|---|
| Una semana después de abrir la preventa de poleras | Post carrusel `post-linea/` | Compártelo en stories |
| Ese mismo día | Story `08-jockeys-lista-de-espera` | Sticker **link** a `cslfitprogram.com/poleras` |
| 2 días después | Story `09-parches-lista-de-espera` | Sticker **link** + sticker **encuesta** "¿Cuál le pondrías a tu mochila?" |
| Cuando llegue la muestra | Foto tuya con el jockey puesto | "Llegó la muestra. La lista de espera tiene prioridad" |

No las publiques la misma semana que abre la preventa de poleras: compiten por atención. Primero vende las poleras.

**Caption del carrusel "Merch CSL":**

> **Merch CSL. Toda la línea.**
>
> Además de las poleras del Drop 01, vienen:
>
> ▪️ 3 jockeys trucker: parche CSL, CSL-FIT bordado y Skull & Bones
> ▪️ 4 parches con velcro para la mochila, la chaqueta o el jockey
>
> Precio y fecha por confirmar. Si te sumas a la lista de espera, te escribo antes que a nadie.
>
> Link en la bio → eliges el modelo → "Avísame cuando salga".
>
> ¿Qué te llevas primero? 👇
>
> #CSLFIT #CrossFit #Weightlifting #HYROX #CrossFitChile #Merch

**Textos para las stories:**
- **Jockeys:** "Se vienen los jockeys CSL. Súmate a la lista y te aviso primero. Link aquí ⬇️"
- **Parches:** "4 parches con velcro. ¿Cuál va en tu mochila?"

---

## Packs y combos (precios PROVISORIOS)

Los precios de jockeys, parches y combos quedan por confirmar con las cotizaciones. **No los publiques todavía**: primero confirma que el margen se mantiene sobre 60 % en la pestaña Packs de la planilla.

| Pack | Precio | Por separado | Ahorro |
|---|---|---|---|
| Polera + jockey | **$37.990** | $42.980 | $4.990 |
| Polera + parche | **$27.990** | $30.980 | $2.990 |
| Polera + jockey + parche | **$42.990** | $50.970 | $7.980 |
| Pack 4 parches | **$23.990** | $31.960 | $7.970 |

Referencia: jockey $19.990 y parche $7.990 por separado; polera a $22.990 (preventa). Después del cierre, la polera del combo pasa a precio regular (+$4.000).

El combo sirve para subir el ticket de quien ya compra polera. Ofrécelo en el mensaje de reserva, cuando los jockeys o parches estén disponibles:

> ¿Le sumas un jockey? Con la polera te queda en **$37.990** en vez de $42.980. O un parche con velcro por **$5.000** más.

Precios, ahorros y márgenes se ajustan en `merch/produccion/CSL-FIT_Drop01_Control.xlsx` (pestañas Parámetros y Packs).

---

## Mensajes por WhatsApp

**Cuando alguien se suma a la lista de espera** (te llega con modelo y talla):

> ¡Listo! Quedaste en la lista de espera del Drop 01 con la **[modelo]** en talla **[talla]** ✅
>
> Te escribo antes que nadie cuando abra la preventa: tendrás 24 horas de acceso anticipado a $22.990.

Anota a cada persona en la planilla (nombre, modelo, talla) y créales una **lista de difusión "Drop 01"**.

**Cuando alguien pide un jockey o un parche** (te llega con el modelo):

> ¡Anotado! Quedaste en la lista de espera del **[jockey o parche + modelo]** 🙌 Te aviso apenas tenga precio y fecha.

**Día 0 · acceso anticipado** (a la lista de espera y a tus alumnos):

> Hola! Te escribo primero porque te sumaste a la lista del **Drop 01** 🔥
>
> Abrí la preventa solo para la lista: tienes 24 horas antes de que la publique.
>
> ▪️ Polera $22.990 (después $26.990)
> ▪️ Pack 2 poleras $44.990
> ▪️ Tallas S a XXL
> ▪️ Retiro en el box o envío a todo Chile
>
> Respóndeme con modelo y talla, o resérvala aquí: cslfitprogram.com/poleras

**Cuando alguien reserva:**

> ¡Buenísimo! Quedas con la **[modelo]** en talla **[talla]** ✅
>
> Para confirmar la reserva, transfiere **[$22.990 / $44.990 el pack]** a:
> **[COMPLETAR: nombre, RUT, banco, tipo y número de cuenta, correo]**
>
> Mándame el comprobante por acá. Las poleras estarán listas a partir del **[COMPLETAR: fecha estimada]** y van con un sticker CSL de regalo. ¿La retiras en el box (sin costo) o te la envío por courier, por pagar? Si es envío, mándame nombre, RUT, dirección, comuna y teléfono.

**Polera de regalo** (cuando alguien contrata 3 meses de plan):

> Como contrataste 3 meses, tienes una polera CSL-FIT de regalo 🎁 ¿Qué modelo y talla quieres? Las ves aquí: cslfitprogram.com/poleras

Anota todo en `merch/produccion/CSL-FIT_Drop01_Control.xlsx`: una fila por producto (un pack de 2 poleras son 2 filas; un combo, una fila por producto; un pack de 4 parches, 1 fila). La pestaña Resumen te dice qué producir por modelo y talla, cuánto llevas cobrado y cuánto falta por cobrar.
