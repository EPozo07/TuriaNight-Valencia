// devuelve precio, copas y evento de una discoteca según la fecha elegida
function obtenerDatosFecha(sala) {
  const fechaElegida = document.getElementById("select-fecha").value;
  const banner = document.getElementById("banner-evento");

  // si es un finde normal, escondemos el banner y devolvemos precio normal
  if (fechaElegida === "normal") {
    banner.classList.add("oculto");
    return {
      activa: true,
      precio: sala.precioNormal.entrada,
      copas: sala.precioNormal.consumicionesIncluidas,
      evento: "",
    };
  }

  // si es fecha especial, enseñamos el banner con su texto correspondiente
  banner.classList.remove("oculto");
  if (fechaElegida === "halloween") {
    banner.textContent = "Mostrando fiestas y precios especiales de Halloween";
  } else if (fechaElegida === "nochevieja") {
    banner.textContent = "Mostrando galas y precios especiales de Nochevieja";
  } else if (fechaElegida === "fallas") {
    banner.textContent = "Mostrando sesiones y precios especiales de Fallas";
  }

  // buscamos los datos de esa fecha dentro de la discoteca
  const infoEspecial = sala.fechasEspeciales[fechaElegida];

  // si la discoteca abre ese día, devolvemos sus datos especiales
  if (infoEspecial && infoEspecial.activa === true) {
    return {
      activa: true,
      precio: infoEspecial.precioEntrada,
      copas: infoEspecial.consumicionesIncluidas,
      evento: infoEspecial.nombreEvento,
    };
  }

  // si esa noche cierra (ej. la3 en fallas o rumbo 144 en nochevieja)
  return {
    activa: false,
    precio: 0,
    copas: 0,
    evento: "",
  };
}
