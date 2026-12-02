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
      continue; // salta a la siguiente discoteca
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

  return resultado;
}
