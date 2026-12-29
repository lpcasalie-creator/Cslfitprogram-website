# CSL Fit Program — sitio web

Sitio estático de Luis Casali (CSL-Fit). Sin framework, sin build: lo que está
en el repo es lo que se publica.

**Despliegue:** Netlify, continuo desde `main`. Un push a `main` publica.

---

## Estructura

El sitio era una sola página hasta el 15 de diciembre de 2026. Hoy es una
portada más una página por producto:

```
/                      index.html          hero · accesos · sobre mí · credenciales
                                           galería · guía gratis · contacto
/entrenamiento/        entrenamiento/      1:1, CSL-Fit Program, Weightlifting Focus
                                           cómo funciona · resumen de la app
/app/                  app/index.html      Training App: plan Atleta y plan Coach
/mentorias/            mentorias/          CSL Mentorías (grupo de estudio para coaches)
/cursos/               cursos/             cursos Burgener Strength
/merch/                merch/index.html    colección CSL-FIT
/gracias.html                              destino del formulario de la guía
/404.html                                  página no encontrada, con los cinco accesos
/poleras/                                  redirección de campaña a /merch/
_headers                                   cabeceras que agrega Netlify
robots.txt · sitemap.xml                   las seis páginas indexables
```

> **Los cinco accesos están en dos lugares:** la portada y la `404.html`. Si
> agregas o quitas un producto, hay que tocar los dos, y renumerar.

> **`/poleras/` redirige con `<meta http-equiv="refresh">`, no con un 301, y es
> a propósito.** Lleva sus propias etiquetas Open Graph y su imagen de campaña:
> un 301 haría que al compartir el enlace se viera la vista previa de `/merch/`
> en vez de la de la polera. Los rastreadores de redes leen las etiquetas y no
> ejecutan el refresh, así que funciona. No lo conviertas a `_redirects`.

> **La app se mudó.** Era una `<section id="app">` al fondo de
> `entrenamiento/index.html`, con todos sus estilos escritos en línea. Ahora es
> `/app/`, con sus dos planes (Atleta y Coach). En `/entrenamiento/` quedó un
> resumen que enlaza allá; no dupliques el contenido entre las dos páginas.
>
> **Plan Atleta es la app sola.** La app *con* programación de Luis no es un
> producto nuevo: es el CSL-Fit Program de `/entrenamiento/`, USD 150/mes, que
> la incluye. El bloque `.plan-suma` lleva de una página a la otra — no crees un
> segundo producto equivalente.
>
> **Plan Coach va por tramos** según cuántos alumnos lleve el coach:
> USD 29/mes hasta 10, USD 59 de 11 a 30, USD 99 sobre 30. El plan Atleta es
> USD 9/mes. Los precios se fijaron el 29 de diciembre de 2026 comparando con
> TrueCoach (USD 30 por 5 alumnos, 70 por 20, 165 por 50), TrainHeroic, y con
> las apps de registro para atletas (Hevy ~USD 3, BTWB USD 8–13, SugarWOD
> ~USD 10). La idea es quedar bajo TrueCoach en los tres tramos y dar más
> alumnos por tramo. Si cambias un precio, cámbialo en los tres lugares:
> la tarjeta, el JSON-LD y el texto del mensaje de WhatsApp.

> **El merch se mudó.** Estaba en `index.html` como `<section id="merch">` y
> ahora vive en `merch/index.html`. Los enlaces a `/#merch` ya no funcionan:
> apuntan a `/merch/`. La carpeta `merch/` además guarda las imágenes de
> producto y de lanzamiento, que ya estaban ahí.

## Archivos compartidos

| Archivo | Qué es |
|---|---|
| `assets/css/site.css` | Todo el estilo del sitio. Las cinco páginas lo enlazan. |
| `assets/js/site.js` | Menú móvil, acordeones, estado del merch, rastreo de clics. |

Antes estaban embebidos en `index.html`. Se sacaron para que las páginas
compartan diseño sin duplicarlo. **Un cambio de color o de tipografía se hace
una vez en `site.css` y afecta a todo el sitio.**

## Convenciones

- **Rutas absolutas siempre:** `/assets/images/foo.webp`, no `assets/...`. Una
  ruta relativa funciona en la raíz y se rompe desde `/cursos/`.
- Cada página tiene su `<title>`, su `description`, su `canonical` y sus etiquetas
  Open Graph propias. No se copian de otra.
- El menú es el mismo en las cinco páginas; el enlace de la página actual lleva
  `aria-current="page"`.

## Medición

GA4 (`G-JZTSQQKQC2`) y pixel de Meta (`984152100780445`) están en el `<head>` de
cada página.

Los enlaces de contacto y de compra llevan `data-programa`. `site.js` distingue
dos acciones:

| Atributo | GA4 | Meta |
|---|---|---|
| `data-programa` solo | `contacto_whatsapp` | `Contact` |
| `+ data-accion="inscripcion"` | `inicio_inscripcion` | `InitiateCheckout` |
| `+ data-accion="app"` | `abrir_app` | `ViewContent` |

Si agregas un enlace de compra o inscripción, ponle `data-accion="inscripcion"`
o quedará contado como una consulta. Los enlaces que llevan a
`cslfit.netlify.app` llevan `data-accion="app"`: entrar a la app no es ni una
consulta ni una compra, y meterla en cualquiera de las dos arruina ese número.

## Tipografía

Las tres fuentes vienen de Google Fonts. Mientras viajan, el navegador dibuja
con la del sistema, que es mucho más ancha: `"1:1 Personal Training"` se partía
en dos líneas y al llegar Barlow Condensed se volvía a juntar, moviendo la
página 59 px justo cuando uno empieza a leer.

En `site.css`, antes de `:root`, hay tres `@font-face` de respaldo
(`Bebas respaldo`, `Barlow Condensed respaldo`, `Barlow respaldo`). **No traen
ningún archivo**: toman la fuente del sistema y la estrechan con `size-adjust`
hasta ocupar lo mismo que la definitiva. Los porcentajes salen de medir la
misma frase en las dos a 100 px; los de alto, de las métricas de cada archivo
(`ascent ÷ upm ÷ size-adjust`).

Llevan `unicode-range` acotado al subconjunto latino **a propósito**. La flecha
`→` de todos los botones no existe en ninguna de las tres fuentes y sale del
sistema; sin ese límite, el `size-adjust` también la encogía. Si agregas un
símbolo fuera del latino y se ve angosto, es esto.

Si cambias una fuente, hay que volver a medir los tres porcentajes.

## Fechas que caducan

El sitio ya quedó dos veces anunciando fechas vencidas. Dos defensas:

- **Precios con vencimiento automático:** `.curso-precio[data-early-hasta="AAAA-MM-DD"]`.
  `site.js` esconde la fila del precio anticipado al pasar esa fecha y cambia la
  etiqueta a "Valor". Cada curso tiene la suya.
- **Mentorías no anuncia fecha de grupo.** El bloque `.prog-cohorte`, con fecha,
  horarios por país y cierre de postulaciones, está en el historial de
  `mentorias/index.html` por si hay que reponerlo.

Si agregas algo con fecha, dale una forma de expirar solo.

## Contenido

El dueño del contenido es Luis. Al escribir copy para este sitio:

- **No inventar datos.** Precios, fechas, certificaciones, cifras de alumnos y
  afirmaciones técnicas salen de él, no del conocimiento general. Si falta un
  dato, se pregunta o se deja fuera.
- **Nada de escasez artificial.** "Solo quedan X cupos" y anuncios de rebaja de
  precio están descartados por decisión suya. Un máximo real de formato, como
  los cinco coaches de las mentorías, sí se puede decir.
- **Tono consultativo:** ofrecer, invitar a escribir y coordinar juntos. No
  presionar ni dejar gente fuera.
- **Español de Chile**, de "tú". Directo, sin modismos argentinos ni mexicanos.

## Verificar antes de publicar

No hay tests. Antes de hacer push conviene levantar el sitio y revisarlo:

```bash
python3 -m http.server 8099 --bind 127.0.0.1
```

Para accesibilidad conviene pasar **axe-core** en vez de comprobar a mano. Las
nueve rutas, a 390 y 1440 px, están hoy en cero hallazgos con las reglas
`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa` y `best-practice`:

```bash
npm pack axe-core@4.10.2 && tar xzf axe-core-*.tgz
# luego inyectar package/axe.min.js con Playwright y correr axe.run()
```

Encontró tres cosas que una revisión a mano se había saltado: que no existía
ningún `<main>`, que los números grandes de los programas estaban en 2.08 de
contraste, y que los ✦ de la cinta se anunciaban uno por uno.

Con rutas absolutas el sitio **no** se puede abrir con `file://`: hay que
servirlo por HTTP. Vale la pena comprobar, en 1440 y 390 px: que no haya scroll
horizontal, anclas rotas, recursos 404 ni errores de JavaScript, y que el menú
móvil y los acordeones sigan abriendo.
