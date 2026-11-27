// Archivo listo

function pintarDiscotecas(lista) {
  const contenedor = document.getElementById("grid-discotecas");
  const contador = document.getElementById("contador-resultados");

  contenedor.innerHTML = "";
  contador.textContent = `${lista.length} discotecas encontradas en Valencia`;

  lista.forEach((sala) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card-sala";
    tarjeta.innerHTML = `
      <img src="${sala.imagen}" alt="${sala.nombre}" />
      <div class="card-body">
        <span class="card-zona">${sala.zona}</span>
        <h3 class="card-titulo">${sala.nombre}</h3>
        <p class="card-precio">Entrada desde <strong>${sala.precioNormal.entrada}€</strong> (${sala.precioNormal.consumicionesIncluidas} cons.)</p>
      </div>
    `;
    contenedor.appendChild(tarjeta);
  });
}

// Al cargar la página, pintamos todas las discotecas iniciales
document.addEventListener("DOMContentLoaded", () => {
  const listaInicial = obtenerDiscotecasFiltradas();
  pintarDiscotecas(listaInicial);
});
