// Devuelve el precio y datos de la discoteca según la fecha elegida
function obtenerDatosFecha(sala) {
  return {
    precio: sala.precioNormal.entrada,
    copas: sala.precioNormal.consumicionesIncluidas,
    evento: ""
  };
}