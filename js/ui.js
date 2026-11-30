function pintarDiscotecas(lista) {
  const contenedor = document.getElementById("grid-discotecas");
  const contador = document.getElementById("contador-resultados");

  if (!contenedor || !contador) return;

  contenedor.innerHTML = "";
  contador.textContent = `${lista.length} ${lista.length === 1 ? "discoteca encontrada" : "discotecas encontradas"} en Valencia`;

  if (lista.length === 0) {
    contenedor.innerHTML = `<p style="color: var(--muted); grid-column: 1 / -1;">No hay discotecas que coincidan con esos filtros. Prueba a subir el presupuesto o cambiar de zona.</p>`;
    return;
  }

  lista.forEach((sala) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card-sala";

    // Generamos las etiquetas de música
    const tagsMusica = sala.musica
      .map((estilo) => `<span class="tag-musica">${estilo}</span>`)
      .join("");

    tarjeta.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${sala.imagen}" alt="${sala.nombre}" loading="lazy" />
        <span class="badge-nota">⭐ ${sala.valoracion.toFixed(1)}</span>
      </div>
      <div class="card-body">
        <span class="card-zona">${sala.zona} · +${sala.edadMinima} años</span>
        <h3 class="card-titulo">${sala.nombre}</h3>
        <p class="card-precio">
          Entrada desde <strong>${sala.precioNormal.entrada}€</strong> 
          (${sala.precioNormal.consumicionesIncluidas} ${sala.precioNormal.consumicionesIncluidas === 1 ? "copa" : "copas"})
        </p>
        <p style="font-size: 0.8rem; color: var(--muted);">👔 Dress code: ${sala.dressCode}</p>
        <div class="card-tags">${tagsMusica}</div>
      </div>
    `;

    contenedor.appendChild(tarjeta);
  });
}

// Inicialización al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  // 1. Pintar catálogo inicial
  const listaInicial = typeof obtenerDiscotecasFiltradas === "function"
    ? obtenerDiscotecasFiltradas()
    : (typeof discotecas !== "undefined" ? discotecas : []);
  pintarDiscotecas(listaInicial);

  // 2. Actualizar texto del slider de precio en tiempo real
  const sliderPrecio = document.getElementById("filtro-precio");
  const textoPrecio = document.getElementById("valor-precio");
  if (sliderPrecio && textoPrecio) {
    sliderPrecio.addEventListener("input", () => {
      textoPrecio.textContent = `${sliderPrecio.value}€`;
    });
  }

  // 3. Abrir/cerrar filtros en móvil
  const btnMovil = document.getElementById("btn-toggle-filtros");
  const panelFiltros = document.getElementById("panel-filtros");
  if (btnMovil && panelFiltros) {
    btnMovil.addEventListener("click", () => {
      panelFiltros.classList.toggle("abierto");
    });
  }
});