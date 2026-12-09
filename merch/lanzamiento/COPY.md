# Lanzamiento Drop 01 — Polera Skull & Bones

El Drop 01 es **un solo modelo: Skull & Bones**. Classic Lime, Se gana desde el inicio, Train Like a Champion y la nueva **línea CSL Hybrid** (polera, musculosa, jockey running y parche) quedan para el **Drop 02**, con su propia lista de espera en la web. Se produce primero la que junte más interesados.

**Oferta**

| | Precio |
|---|---|
| Polera Skull & Bones, precio preventa | **$22.990** |
| Polera, precio regular (después del cierre) | $26.990 |
| Pack 2 poleras Skull & Bones (tallas a elección) | **$44.990** (ahorras $8.990 frente al precio regular) |
| Polera de regalo | Al contratar 3 meses de cualquier plan mensual: 1:1 Personal Training, Weightlifting Focus o CSL-Fit Program |
| Sticker CSL | De regalo con cada polera |

**Entrega:** retiro sin costo en el box, o envío a todo Chile por courier, por pagar.

**Link para todo:** `cslfitprogram.com/poleras`. Ponlo en la bio, en los stickers de link y en WhatsApp. Al compartirlo muestra la imagen de las poleras y lleva directo a la sección. Las visitas quedan registradas en Google Analytics con la campaña `drop01`.

**Piezas**
- `post/`: carrusel de 6 láminas, 1080×1350: portada, el origen (Est. 2012), detalles y precio, cómo reservar, pack y regalo, y Drop 02 (las 4 poleras). Súbelas en orden.
- `stories/`: 8 stories, 1080×1920. La 06 es la guía de tallas: déjala en una historia destacada "Merch".
- `og/poleras-og.png`: la imagen que aparece al compartir el link. Ya está cargada en la web.
- `post-linea/`: carrusel "Merch CSL" de 4 láminas (portada, jockeys, parches, cómo sumarse a la lista). Para jockeys y parches.
- `stories/08-jockeys-lista-de-espera` y `stories/09-parches-lista-de-espera`: lista de espera de jockeys y parches.

- `destacadas/`: portadas para las historias destacadas: `merch`, `tallas`, `programas` y `clientes`. Al crear la destacada, toca "Editar portada" y elige la imagen; Instagram usa el círculo del centro. Sube a "Clientes" las fotos que te manden los compradores (la tarjeta de la bolsa les pide etiquetarte).

Las imágenes de jockeys salen de tus mockups y las de parches son el diseño: no son fotos del producto. Cuando lleguen las muestras, reemplázalas por fotos reales.

Cuando tengas fotos reales, agrega al carrusel fotos tuyas o de atletas entrenando con la Skull, después de la lámina 3.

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
| −2 | Story `02-encuesta-talla` | Sticker **encuesta** con 4 opciones: S · M · L · XL o XXL. Te da una idea de cuántas hacer por talla |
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

> **Drop 01: Skull & Bones. Solo en preventa.**
>
> CSL nació en 2012. Esta polera lo lleva en la espalda: calavera, huesos cruzados y el año en que empezó todo. Al frente, CSL-FIT Strength for Life.
>
> ▪️ Negro acid wash, estampado tono hueso, frente + espalda
> ▪️ $22.990 en preventa (después $26.990)
> ▪️ Pack 2 poleras $44.990: una para ti y otra para tu partner de WOD
> ▪️ Tallas S a XXL · Retiro en el box o envío a todo Chile
>
> Se produce solo lo que se reserva. Y si contratas 3 meses de cualquier plan, la polera va de regalo.
>
> Para reservar: link en la bio, eliges tu talla y me escribes directo por WhatsApp.
>
> En la última lámina está lo que viene en el Drop 02. ¿Cuál quieres que salga primero? 👇
>
> #CSLFIT #CrossFit #Weightlifting #HYROX #Halterofilia #CrossFitChile #Merch

---

## Textos para stories (si quieres agregar texto encima)

- **Lista de espera:** "Súmate a la lista de espera de la Skull & Bones: 24 horas de acceso anticipado al precio de preventa. Link aquí ⬇️"
- **Teaser:** "Algo viene. Activa el recordatorio."
- **Encuesta de talla:** "¿Qué talla usas?" (encuesta: S · M · L · XL o XXL)
- **Preventa abierta:** "Abrió la preventa de la Skull & Bones a $22.990. Se produce solo lo reservado. Link aquí ⬇️"
- **Pack y regalo:** "Dos Skull por $44.990, una para ti y otra para tu partner. Y si entrenas conmigo 3 meses, una va de regalo."
- **Referido:** "Reserva con un amigo o amiga y los dos se llevan un parche de regalo."
- **WOD Drop 01:** "Este sábado, clase abierta y poleras para probarte. Trae a quien quieras."
- **Detalle Skull:** "CSL nació en 2012. Esta polera lo lleva en la espalda."
- **Últimos días:** "Quedan 2 días de preventa. Después sube a $26.990."

---

## Impulso de ventas

### 1. Embajadores (2, con la producción)

Dos personas, las dos con la **Skull & Bones**. Elige alumnos que suban contenido seguido y que se vean distintos entre sí (por ejemplo, un hombre y una mujer, o halterofilia y HYROX). Reciben su polera con la producción, de regalo. Anótalos en la planilla con Producto "Polera regalo plan" y en Notas "Embajador".

Su contenido llega después de la preventa, así que sirve para la venta a precio regular, la entrega y el Drop 02. **Durante la preventa, el embajador eres tú:** usa la muestra en todas tus clases.

**Mensaje de invitación** (mándalo antes del día 0, para que no compren la suya):

> Hola [nombre]! Estoy lanzando las poleras CSL-FIT y quiero que tú seas una de las primeras personas en usar la **Skull & Bones** 🙌 Te la regalo.
>
> A cambio, solo te pido que cuando te llegue subas una story entrenando con ella y me etiquetes (@luis_casali). Y si me mandas una foto o un video corto entrenando, lo uso en mis redes, siempre mencionándote.
>
> ¿Te animas? Dime tu talla y te la entrego apenas llegue la producción.

**Cuando llega la polera:** entrégasela en el box, sácale una foto con ella puesta en ese momento y graba sus clips para el Reel 3. Pídele que suba su story esa misma semana.

### 2. Referido con parche

**Regla:** quien reserva y nombra a un amigo o amiga que también reserva durante la preventa, recibe un parche de regalo, y su amigo o amiga también. Los dos parches se entregan junto con las poleras.

- Pieza: story `10-referido`. Súbela el día 1 y repítela a mitad de la preventa.
- En la planilla: 1 fila "Parche regalo referido" por persona, con el modelo de parche que elija. En Notas, "Referido de [nombre]".
- Antes de publicarla, confirma con el proveedor que los parches llegan antes de la entrega de las poleras. Si no llegan a tiempo, cambia el regalo por un segundo sticker y no publiques la pieza.

**Agrega esta línea al mensaje de reserva:**

> PD: si alguien más se suma contigo, dime su nombre y los dos se llevan un parche de regalo.

### 3. Evento "WOD Drop 01"

Clase abierta en el box el primer sábado de la preventa. Es el día de más ventas presenciales.

- Piezas: `evento/post-wod-drop01.png` y `stories/11-evento-wod-drop01.png`. Ahora dicen "Fecha y hora por confirmar": pásame la fecha y las regenero.
- Publica el post 7 días antes y la story 3 días antes, el día anterior y el mismo día (con cuenta regresiva).

**Checklist del día:**
- Muestras de la Skull en todas las tallas, colgadas a la vista (pídelas al taller con la muestra).
- El celular con la planilla abierta y el QR de `cslfitprogram.com/poleras` impreso.
- WOD de 20 a 30 minutos escalable para todos los niveles, en parejas (así cada uno trae a alguien).
- Al terminar, foto grupal con las poleras: ese es el post del día siguiente.
- Quien reserve ahí mismo, al precio de preventa y con el referido vigente.

**Mensaje a alumnos (WhatsApp):**

> Este sábado [fecha] a las [hora] hacemos el **WOD Drop 01** en el box: clase abierta, en parejas, para todos los niveles. Trae a quien quieras 💪
>
> Van a estar las poleras nuevas para que te las pruebes y las reserves a precio preventa.

### 4. Reels del proceso (uno por semana)

Graba con el celular en vertical, con luz natural o la del box, sin filtros. 15 a 30 segundos. Texto en pantalla grande en el primer segundo.

| # | Reel | Tomas | Texto en pantalla (gancho) | Cuándo |
|---|---|---|---|---|
| 1 | La historia del Skull | Tú en el box contando en 3 frases por qué CSL nació en 2012; termina mostrando la espalda de la polera | "Esta polera tiene 14 años de historia" | Día −3 |
| 2 | Del archivo a la polera | Pantalla con el diseño → tú entrenando con la muestra → polera terminada (si puedes grabar en el taller, mejor) | "Así se hace una polera CSL-FIT" | Día 1 |
| 3 | Pruébatela en el WOD | Clips de los embajadores entrenando (snatch, wall balls, remo) con su polera | "Así se ve en el WOD" | La semana de la entrega |
| 4 | Armando los pedidos | Mesa con poleras dobladas, sticker, tarjeta, bolsa cerrada, nombres de compradores tapados | "Preparando los pedidos del Drop 01" | Después del cierre: anuncia la entrega y arma la expectativa del Drop 02 |

Usa audio en tendencia de Instagram con volumen bajo, o tu voz. En el caption, siempre el link en la bio y "Guarda este reel".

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

**Cuando alguien se suma a la lista de espera** (te llega con la talla):

> ¡Listo! Quedaste en la lista de espera de la **Skull & Bones** en talla **[talla]** ✅
>
> Te escribo antes que nadie cuando abra la preventa: tendrás 24 horas de acceso anticipado a $22.990.

Anota a cada persona en la planilla (nombre, modelo, talla) y créales una **lista de difusión "Drop 01"**.

**Cuando alguien pide una polera del Drop 02** (te llega con el modelo):

> ¡Anotado! Quedaste en la lista de espera de la **[modelo]** para el Drop 02 🙌 Te aviso apenas tenga fecha. Mientras tanto, ya está la lista de la Skull & Bones: cslfitprogram.com/poleras

En la planilla, anótalos con su modelo y Estado "Lista de espera": la pestaña Resumen te muestra cuál del Drop 02 tiene más interesados.

**Cuando alguien pide un jockey o un parche** (te llega con el modelo):

> ¡Anotado! Quedaste en la lista de espera del **[jockey o parche + modelo]** 🙌 Te aviso apenas tenga precio y fecha.

**Día 0 · acceso anticipado** (a la lista de espera y a tus alumnos):

> Hola! Te escribo primero porque te sumaste a la lista del **Drop 01** 🔥
>
> Abrí la preventa solo para la lista: tienes 24 horas antes de que la publique.
>
> ▪️ Skull & Bones $22.990 (después $26.990)
> ▪️ Pack 2 poleras $44.990
> ▪️ Tallas S a XXL
> ▪️ Retiro en el box o envío a todo Chile
>
> Respóndeme con tu talla, o resérvala aquí: cslfitprogram.com/poleras

**Cuando alguien reserva:**

> ¡Buenísimo! Quedas con la **Skull & Bones** en talla **[talla]** ✅
>
> Para confirmar la reserva, transfiere **[$22.990 / $44.990 el pack]** a:
> **[COMPLETAR: nombre, RUT, banco, tipo y número de cuenta, correo]**
>
> Mándame el comprobante por acá. Las poleras estarán listas a partir del **[COMPLETAR: fecha estimada]** y van con un sticker CSL de regalo. ¿La retiras en el box (sin costo) o te la envío por courier, por pagar? Si es envío, mándame nombre, RUT, dirección, comuna y teléfono.

**Polera de regalo** (cuando alguien contrata 3 meses de plan):

> Como contrataste 3 meses, tienes una polera Skull & Bones de regalo 🎁 ¿Qué talla quieres? La ves aquí: cslfitprogram.com/poleras

Anota todo en `merch/produccion/CSL-FIT_Drop01_Control.xlsx`: una fila por producto (un pack de 2 poleras son 2 filas; un combo, una fila por producto; un pack de 4 parches, 1 fila). La pestaña Resumen te dice qué producir por modelo y talla, cuánto llevas cobrado y cuánto falta por cobrar.

## Línea CSL Hybrid (Drop 02)

Cuatro piezas para atletas híbridos: polera, musculosa, jockey running y parche velcro. Fotos en `merch/lookbook/producto-hybrid-*.jpg` y `merch/mockups/jockey-4-csl-hybrid.jpg`.

Polera y musculosa negras. Frente: "CSL HYBRID / Hybrid & Endurance Program". Espalda: "CSL ENDURANCE · 8 × 1 KM + 8 STATIONS" con las estaciones. **No usa la palabra HYROX** (es marca registrada): si algún día quieres el nombre en la polera, se necesita autorización de HYROX.

**Caption para mostrarla (post o story):**

> Para los que corren y empujan trineo. 🏃🛷
>
> Línea CSL Hybrid: polera, musculosa, jockey running y parche velcro. 8 × 1 km + 8 estaciones en la espalda. Negro y lima.
>
> Es parte del Drop 02. Si quieres alguna pieza, súmate a la lista de espera en cslfitprogram.com/poleras: se produce primero la que junte más interesados.
>
> #CSLFIT #HybridTraining #Endurance #FunctionalFitness #CrossFitChile

**Story con encuesta:** foto `merch/lookbook/producto-hybrid-espalda.jpg` + sticker de encuesta "¿Qué pieza CSL Hybrid quieres?" (Polera / Musculosa) y otra con (Jockey / Parche). A quienes voten "Sí", escríbeles con el mensaje de lista de espera del Drop 02.

**Cuando alguien pide la línea CSL Hybrid** (el mensaje de la web trae "Me interesa: …"):

> ¡Anotado! Quedaste en la lista de la línea CSL Hybrid para el Drop 02 🙌 Te aviso apenas tenga fecha y precio. ¿Qué talla usas en polera o musculosa?

En la planilla, anota una fila por pieza: Modelo "CSL Hybrid", "Musculosa CSL Hybrid", "Jockey CSL Hybrid" o "Parche CSL Hybrid".
