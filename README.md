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
