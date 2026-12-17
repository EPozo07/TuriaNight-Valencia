# TuriaNight Valencia

Aplicación web para buscar y filtrar discotecas o salas de fiesta en Valencia según zona, música, edad, presupuesto, fecha especial y cercanía.

- **Web publicada:** [https://turianight-valencia.vercel.app/]
- **Creadores:** [Eloy Pozo Esteban], [Xavier Garrigues García], [Jose Antonio Soriano Pereira]
- **Módulo:** Diseño de Interfaces Web (2º DAW)

---

## 1. Reparto del equipo y estructura

El proyecto está hecho con HTML, CSS y JavaScript para mantener el código limpio y fácil de mantener con las herramientas que hemos dado en clase:

- "index.html" y "css/styles.css" (**[Eloy]**): Maquetación semántica, diseño responsive, estilos oscuros, ventana modal, accesibilidad y despliegue en Vercel.
- "js/filters.js" y "js/ui.js" (**[Xavier]**): Lógica de filtrado combinado, buscador en tiempo real, ordenación y pintado dinámico de tarjetas y modal.
- "js/data.js", "js/dates.js", `js/geo.js` y carpeta "img/" (**[Toni]**): Base de datos de las 16 salas reales de Valencia, precios/avisos en fechas especiales (Halloween, Nochevieja, Fallas) y cálculo de distancia con la API de geolocalización.
---

## 2. Guía de estilo

Se ha elegido un tema oscuro pensado para el ocio nocturno:

- **Colores principales:**
  - Fondo general: "#0b0b0f"
  - Fondo de tarjetas y paneles: "#14141d"
  - Bordes e inputs: "#262636" y "#1f1f2e"
  - Color de acento (botones y avisos): "#7c3aed" / "#8b5cf6"
  - Texto destacado y enlaces: "#a78bfa"
  - Texto principal y secundario: "#f3f4f6" y "#d1d5db"
  - Etiqueta de valoración: "#059669"
- **Tipografía:** "Arial, Helvetica, sans-serif".
- **Diseño Responsive:** Las tarjetas se colocan solas en columnas según el tamaño de la pantalla, y en pantallas pequeñas (menos de 768px, como en móvil) los filtros se esconden en un botón desplegable para no ocupar toda la vista.

---

## 3. Funcionalidades

- Filtro simultáneo por zona de Valencia, estilo musical, edad mínima y presupuesto máximo que quieras.
- Buscador instantáneo por nombre de sala o calle, además te ayuda si no te sabes el nombre al 100% y con un par de letras te sale la discoteca.
- Selector de fechas especiales que actualiza tarifas y muestra un aviso superior.
- Ordenación por calidad-precio, más baratas o cercanía real usando "navigator.geolocation", es una API propia de JavaScript para la geolocaclización.
- Ventana modal con dirección exacta, horario, precio y enlace directo a Google Maps.

---

## 4. Accesibilidad, validación y pruebas

- **Accesibilidad (WCAG 2.1 AA):**
  - Etiquetas `<label for="...">` asociadas a todos los controles y formularios para que no haya ningún tipo de error.
  - Atributos ARIA en el modal (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`), en avisos dinámicos (`aria-live="polite"`) y `aria-label` en botones de icono. Como ejemplo, esto seriviria para personas ciegas que no puedan ver lo que hacen, gracias a esto el lector de pantalla le ayudaria a seguir la web.
  - Ajuste de tonos de gris y morado para superar el ratio de contraste mínimo de 4.5:1.
  - Verificado con la auditoría Lighthouse de Chrome
- **Validación y navegadores:**
  - Hoja de estilos comprobada en el validador CSS de la W3C sin errores.
  - Probado en escritorio (Google Chrome y Mozilla Firefox) y en móvil (Android/iOS) desde el enlace HTTPS de Vercel.

---

## 5. Problemas encontrados y soluciones

1. **Bloqueo del GPS en local:** Al abrir el HTML directamente en el navegador, la geolocalización fallaba por seguridad y a veces tardaba en activar y desactivar la ubicación, pero lo hemos podido arreglar cambiando el index.html en la función a la que se llama al hacer click al boton de la ubicación cambiándola a una ya creada, pasando de pedirUbicación() a alternarUbicación().
2. **Fotos de distintos tamaños:** Las imágenes reales a veces fallaban y no encontrabamos la manera de que todas cargasen sin que ninguna tenga cualquier error, lo que hicimos para ello era subirlas todas a github, ya que asi estaban subidasa un servidor y como esta conectado a nuestro repositorio, ha facilitado a la hora de subirlas.
3. **Obtener ubicación de los datos de las discotecas** El archivo de ui.js no recogía debidamente la información desde data.js, al abrir el modal el enlace salía correctamente gracias a un código de "rescate", igualmente, se decidió recoger correctamente la variable de data.js. Pasando en ui.js de recoger "sala.maps" a "sala.mapsUrl"

---

## 6. Declaración de uso de herramientas de apoyo (IA)
  Para el uso de la IA lo que hemos hecho ha sido ayudarnos en ella para implementar posibles mejoras en nuestra web, posibles ya que si alguna no nos gustaba no la hemos implementado, además todo lo implementado antes lo hemos entendido para saber lo que poniamos.

  **Partes donde mas nos hemos apoyado**:
  - En el centro de datos que hemos hecho de todas las discotecas lo que hicimos fue hacernos un documento con los datos de todas las discotecas, era un documento de google y se lo pasamos a la ia para que nos pueda juntar esos datos e implementarlos en un json o js.
  - En la parte de los estilos es donde menos estamos especializados, pero tampoco queriamos hacer algo tan complejo de lo que no entendiesemos, asi que con ayuda de la IA, fuimos implementando poco a poco los estilos que conocemos para hacer una interfaz simple pero accesible y visual
