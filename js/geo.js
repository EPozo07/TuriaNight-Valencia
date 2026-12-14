// variable para saber si ya tenemos la ubicación del usuario
let ubicacionActiva = false;

function alternarUbicacion() {
  if (ubicacionActiva) {
    desactivarUbicacion();
    return;
  }

  pedirUbicacion();
}

// pide permiso al navegador para saber dónde estás
function pedirUbicacion() {
  if (!navigator.geolocation) {
    alert("Tu navegador no permite usar la ubicación.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    function (posicion) {
      const miLat = posicion.coords.latitude;
      const miLng = posicion.coords.longitude;

      calcularDistancias(miLat, miLng);
      ubicacionActiva = true;

      // cambiamos el texto del botón para permitir desactivar la ubicación
      const boton = document.getElementById("btn-ubicacion");
      if (boton) {
        boton.textContent = "📍 Desactivar mi ubicación";
      }

      // volvemos a pintar la web para que salgan los km en las tarjetas
      actualizarWeb();
    },
    function () {
      alert("No se pudo obtener tu ubicación. Revisa los permisos del navegador.");
    }
  );
}

function desactivarUbicacion() {
  ubicacionActiva = false;

  for (let i = 0; i < discotecas.length; i++) {
    delete discotecas[i].distanciaKm;
  }

  const criterioOrden = document.getElementById("ordenar-por");
  if (criterioOrden.value === "distancia") {
    criterioOrden.value = "calidad-precio";
  }

  const boton = document.getElementById("btn-ubicacion");
  if (boton) {
    boton.textContent = "📍 Usar mi ubicación";
  }

  actualizarWeb();
}

// calcula los km aproximados desde tu posición hasta cada discoteca
function calcularDistancias(miLat, miLng) {
  for (let i = 0; i < discotecas.length; i++) {
    const sala = discotecas[i];

    // diferencia de coordenadas pasada a kilómetros aproximados
    const difLatKm = (sala.coords.lat - miLat) * 111;
    const difLngKm = (sala.coords.lng - miLng) * 85;

    // distancia en línea recta (teorema de Pitágoras)
    const km = Math.sqrt(difLatKm * difLatKm + difLngKm * difLngKm);

    // guardamos la distancia redondeada a 1 decimal dentro de cada discoteca
    sala.distanciaKm = Number(km.toFixed(1));
  }
}