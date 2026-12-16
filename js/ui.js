// guardamos la lista que se está viendo en pantalla para saber cuál se pulsa
let listaActual = [];

// función principal que actualiza toda la pantalla
function actualizarWeb() {
  // actualizamos el numerito del slider de precio
  const precioMax = document.getElementById("filtro-precio").value;
  document.getElementById("valor-precio").textContent = precioMax + "€";

  // filtramos la lista, la guardamos y la pintamos
  listaActual = filtrarLista(discotecas);
  pintarDiscotecas(listaActual);
}

// dibuja las tarjetas en el html
function pintarDiscotecas(lista) {
  const contenedor = document.getElementById("grid-discotecas");
  const contador = document.getElementById("contador-resultados");
  const criterioOrden = document.getElementById("ordenar-por").value;

  contenedor.innerHTML = "";
  contador.textContent = lista.length + " discotecas encontradas en Valencia";

  // si eligió ordenar por distancia pero aún no activó su ubicación, avisamos
  if (criterioOrden === "distancia" && ubicacionActiva === false) {
    contador.textContent +=
      " (Pulsa 'Usar mi ubicación' para ordenar por cercanía)";
  }

  // si no hay resultados, mostramos un aviso
  if (lista.length === 0) {
    contenedor.innerHTML =
      "<p style='color: #9ca3af;'>No hay discotecas con esos filtros (prueba a subir el presupuesto).</p>";
    return;
  }

  // recorremos cada discoteca y creamos su tarjeta
  for (let i = 0; i < lista.length; i++) {
    const sala = lista[i];
    const datosFecha = obtenerDatosFecha(sala);

    // creamos las etiquetas de música con un bucle normal
    let etiquetasMusica = "";
    for (let j = 0; j < sala.musica.length; j++) {
      etiquetasMusica +=
        "<span class='tag-musica'>" + sala.musica[j] + "</span>";
    }

    // si hay fiesta especial, preparamos una línea con el nombre del evento
    let textoEvento = "";
    if (datosFecha.evento !== "") {
      textoEvento =
        "<p style='color: #c4b5fd; font-size: 13px; font-weight: bold;'>" +
        datosFecha.evento +
        "</p>";
    }

    // si la ubicación está activa, mostramos la distancia en km de geo.js
    let textoDistancia = "";
    if (ubicacionActiva === true) {
      textoDistancia =
        "<p style='color: #06b6d4; font-size: 13px; font-weight: bold;'>📍 A " +
        sala.distanciaKm +
        " km de ti</p>";
    }

    // escribimos el html de la tarjeta (con onclick para abrir su ficha)
    contenedor.innerHTML += `
      <article class="card-sala" onclick="abrirModal(${i})" style="cursor: pointer;">
        <div class="card-img-wrapper">
          <img 
            src="${sala.imagen}" 
            alt="${sala.nombre}" 
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600';" 
          />
          <span class="badge-nota">${sala.valoracion}</span>
        </div>
        <div class="card-body">
          <span class="card-zona">${sala.zona} · +${sala.edadMinima} años</span>
          <h3 class="card-titulo">${sala.nombre}</h3>
          ${textoEvento}
          ${textoDistancia}
          <p class="card-precio">
            Entrada desde <strong>${datosFecha.precio}€</strong> (${datosFecha.copas} copa/s)
          </p>
          <p style="font-size: 0.8rem; color: #9ca3af;">Dress code: ${sala.dressCode}</p>
          <div class="card-tags">${etiquetasMusica}</div>
        </div>
      </article>
    `;
  }
}

// abre la ventana con los detalles de la discoteca pulsada
function abrirModal(indice) {
  const sala = listaActual[indice];
  const datosFecha = obtenerDatosFecha(sala);

  document.getElementById("modal-titulo").textContent = sala.nombre;
  document.getElementById("modal-zona").textContent =
    sala.zona + " · +" + sala.edadMinima + " años";
  document.getElementById("modal-direccion").textContent =
    "📍 " + sala.direccion;

  // si tiene horario en data.js lo ponemos, si no ponemos uno por defecto
  if (sala.horario) {
    document.getElementById("modal-horario").textContent = "🕒 " + sala.horario;
  } else {
    document.getElementById("modal-horario").textContent = "🕒 00:00 a 06:30";
  }

  // mostramos precio (y el nombre del evento si hay fiesta especial)
  let textoPrecio =
    "💶 Entrada: " +
    datosFecha.precio +
    "€ (" +
    datosFecha.copas +
    " copa/s) · Copa extra: " +
    sala.precioNormal.copaExtra +
    "€";
  if (datosFecha.evento !== "") {
    textoPrecio = "🎉 " + datosFecha.evento + " | " + textoPrecio;
  }
  document.getElementById("modal-precio").textContent = textoPrecio;

  // enlace a Google Maps (coge mapsUrl de data.js)
  const enlaceMaps = document.getElementById("modal-maps");
  if (sala.mapsUrl) {
    enlaceMaps.href = sala.mapsUrl;
  } else {
    enlaceMaps.href =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(sala.nombre + " " + sala.direccion + " Valencia");
  }

  // quitamos la clase oculto de #modal-detalle para enseñar la ventana
  document.getElementById("modal-detalle").classList.remove("oculto");
}

// cierra la ventana emergente
function cerrarModal() {
  document.getElementById("modal-detalle").classList.add("oculto");
}

// botón para reiniciar todos los filtros
function limpiarFiltros() {
  document.getElementById("select-fecha").value = "normal";
  document.getElementById("filtro-zona").value = "todas";
  document.getElementById("filtro-musica").value = "todas";
  document.getElementById("filtro-edad").value = "todas";
  document.getElementById("filtro-precio").value = 30;
  document.getElementById("buscador-nombre").value = "";
  actualizarWeb();
}

// abre o cierra el menú de filtros en móvil
function alternarFiltrosMovil() {
  const panel = document.getElementById("panel-filtros");
  panel.classList.toggle("abierto");
}

// ejecutamos todo al abrir la página
actualizarWeb();
