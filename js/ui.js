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

  contenedor.innerHTML = "";
  contador.textContent = lista.length + " discotecas encontradas en Valencia";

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
          <p class="card-precio">
            Entrada desde <strong>${datosFecha.precio}€</strong> (${datosFecha.copas} copas)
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

  document.getElementById("modal-img").src = sala.imagen;
  document.getElementById("modal-titulo").textContent = sala.nombre;
  document.getElementById("modal-zona").textContent =
    sala.zona + " · +" + sala.edadMinima + " años";
  document.getElementById("modal-direccion").textContent =
    "Dirección: " + sala.direccion;

  // si tiene horario en data.js lo ponemos, si no ponemos uno por defecto
  if (sala.horario) {
    document.getElementById("modal-horario").textContent =
      "Horario: " + sala.horario;
  } else {
    document.getElementById("modal-horario").textContent =
      "Horario: 00:00 a 06:30";
  }

  // si hay evento especial en esa fecha lo mostramos
  if (datosFecha.evento !== "") {
    document.getElementById("modal-evento").textContent =
      "Evento especial: " + datosFecha.evento;
  } else {
    document.getElementById("modal-evento").textContent =
      "Sesión habitual de fin de semana";
  }

  document.getElementById("modal-precio").textContent =
    "Entrada: " +
    datosFecha.precio +
    "€ (" +
    datosFecha.copas +
    " copas) · Copa extra: " +
    sala.precioNormal.copaExtra +
    "€";

  // enlace a Google Maps (usa el campo maps o busca por nombre y dirección)
  const enlaceMaps = document.getElementById("modal-maps");
  if (sala.maps) {
    enlaceMaps.href = sala.maps;
  } else {
    enlaceMaps.href =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(sala.nombre + " " + sala.direccion + " Valencia");
  }

  // quitamos la clase oculto para enseñar la ventana
  document.getElementById("modal-sala").classList.remove("oculto");
}

// cierra la ventana emergente
function cerrarModal() {
  document.getElementById("modal-sala").classList.add("oculto");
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
