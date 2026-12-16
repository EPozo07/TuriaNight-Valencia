// filtra las discotecas según lo que haya elegido el usuario
function filtrarLista(listaOriginal) {
  const zona = document.getElementById("filtro-zona").value;
  const musica = document.getElementById("filtro-musica").value;
  const edad = document.getElementById("filtro-edad").value;
  const precioMax = Number(document.getElementById("filtro-precio").value);
  const textoBuscado = document
    .getElementById("buscador-nombre")
    .value.toLowerCase();
  const resultado = [];

  // recorremos todas las discotecas una a una
  for (let i = 0; i < listaOriginal.length; i++) {
    const sala = listaOriginal[i];
    const datosFecha = obtenerDatosFecha(sala);

    // 0. comprobar si abre en la fecha elegida
    if (datosFecha.activa === false) {
      continue;
    }

    // 1. comprobar zona
    let cumpleZona = false;
    if (zona === "todas" || sala.zona === zona) {
      cumpleZona = true;
    }

    // 2. comprobar música
    let cumpleMusica = false;
    if (musica === "todas" || sala.musica.includes(musica)) {
      cumpleMusica = true;
    }

    // 3. comprobar edad mínima
    let cumpleEdad = false;
    if (edad === "todas" || sala.edadMinima >= Number(edad)) {
      cumpleEdad = true;
    }

    // 4. comprobar precio máximo
    let cumplePrecio = false;
    if (datosFecha.precio <= precioMax) {
      cumplePrecio = true;
    }

    // 5. comprobar buscador por nombre o calle
    let cumpleTexto = false;
    const nombreMinus = sala.nombre.toLowerCase();
    const direccionMinus = sala.direccion.toLowerCase();
    if (
      nombreMinus.includes(textoBuscado) ||
      direccionMinus.includes(textoBuscado)
    ) {
      cumpleTexto = true;
    }

    // si cumple las 5 condiciones, la guardamos
    if (
      cumpleZona &&
      cumpleMusica &&
      cumpleEdad &&
      cumplePrecio &&
      cumpleTexto
    ) {
      resultado.push(sala);
    }
  }

  // devolvemos la lista ya ordenada según lo elegido
  return ordenarLista(resultado);
}

// ordena las discotecas con dos bucles for normales (método burbuja)
function ordenarLista(lista) {
  const criterio = document.getElementById("ordenar-por").value;

  for (let i = 0; i < lista.length; i++) {
    for (let j = i + 1; j < lista.length; j++) {
      let cambiar = false;

  if (criterio === "por-defecto") {
        // alfabéticamente (A-Z)
        if (lista[i].nombre.toLowerCase() > lista[j].nombre.toLowerCase()) {
          cambiar = true;
        }
      } else if (criterio === "precio-asc") {
        // más baratas primero (comparamos precio según la fecha elegida)
        const precioA = obtenerDatosFecha(lista[i]).precio;
        const precioB = obtenerDatosFecha(lista[j]).precio;
        if (precioA > precioB) {
          cambiar = true;
        }
      } else if (criterio === "calidad-precio") {
        // mejor valoración primero
        if (lista[i].valoracion < lista[j].valoracion) {
          cambiar = true;
        }
      } else if (criterio === "distancia" && ubicacionActiva === true) {
        // más cerca de mí primero (comparamos distanciaKm calculada en geo.js)
        if (lista[i].distanciaKm > lista[j].distanciaKm) {
          cambiar = true;
        }
      }
      // intercambiamos las dos discotecas si hace falta
      if (cambiar === true) {
        const aux = lista[i];
        lista[i] = lista[j];
        lista[j] = aux;
      }
    }
  }

  return lista;
}
