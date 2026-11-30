const discotecas = [
  {
    id: 1,
    nombre: "Mya Valencia",
    zona: "Ciudad de las Artes",
    direccion: "Av. del Professor López Piñero, 5",
    coords: { lat: 39.4545, lng: -0.3547 },
    imagen: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800",
    musica: ["Reggaeton", "Comercial"],
    edadMinima: 18,
    dressCode: "Arreglado",
    valoracion: 4.5,
    precioNormal: { entrada: 15, consumicionesIncluidas: 1, copaExtra: 10 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Mya Horror Circus", precioEntrada: 25, consumicionesIncluidas: 1, extra: "Concurso de disfraces y decoración integral" },
      nochevieja: { activa: true, nombreEvento: "NYE Gala Umbracle & Mya", precioEntrada: 45, consumicionesIncluidas: 2, extra: "Cotillón y recena incluidos" },
      fallas: { activa: true, nombreEvento: "Fallas Festival", precioEntrada: 20, consumicionesIncluidas: 1, extra: "Sesión especial de Fallas" }
    }
  },
  {
    id: 2,
    nombre: "Marina Beach Club",
    zona: "Playa / Marina",
    direccion: "Marina Real Juan Carlos I",
    coords: { lat: 39.4631, lng: -0.3235 },
    imagen: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800",
    musica: ["Comercial", "Techno"],
    edadMinima: 21,
    dressCode: "Muy arreglado",
    valoracion: 4.6,
    precioNormal: { entrada: 20, consumicionesIncluidas: 1, copaExtra: 12 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Marina Haunted Night", precioEntrada: 30, consumicionesIncluidas: 1, extra: "Ambientación temática" },
      nochevieja: { activa: true, nombreEvento: "Marina NYE", precioEntrada: 50, consumicionesIncluidas: 2, extra: "Copa de bienvenida y cotillón" },
      fallas: { activa: true, nombreEvento: "Fallas frente al mar", precioEntrada: 25, consumicionesIncluidas: 1, extra: "Sesión diurna y nocturna" }
    }
  },
  {
    id: 3,
    nombre: "Akuarela",
    zona: "Playa / Marina",
    direccion: "Calle de Eugènia Viñes, 152",
    coords: { lat: 39.4764, lng: -0.3248 },
    imagen: "https://images.unsplash.com/photo-1571266028243-d220c6a8b0e5?w=800",
    musica: ["Reggaeton", "Comercial"],
    edadMinima: 18,
    dressCode: "Casual / Arreglado",
    valoracion: 4.2,
    precioNormal: { entrada: 12, consumicionesIncluidas: 1, copaExtra: 8 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Noche de los Muertos", precioEntrada: 18, consumicionesIncluidas: 1, extra: "Chupito de bienvenida si vas disfrazado" },
      nochevieja: { activa: true, nombreEvento: "Fin de Año Universitario", precioEntrada: 35, consumicionesIncluidas: 2, extra: "Cotillón" },
      fallas: { activa: true, nombreEvento: "Especial Fallas Playa", precioEntrada: 15, consumicionesIncluidas: 1, extra: "Especial hits" }
    }
  },
  {
    id: 4,
    nombre: "Piccadilly Downtown Club",
    zona: "Ruzafa",
    direccion: "Carrer dels Tomasos, 14",
    coords: { lat: 39.4628, lng: -0.3736 },
    imagen: "https://images.unsplash.com/photo-1545128485-c400e7702796?w=800",
    musica: ["Indie", "Comercial"],
    edadMinima: 18,
    dressCode: "Informal",
    valoracion: 4.4,
    precioNormal: { entrada: 10, consumicionesIncluidas: 1, copaExtra: 8 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Indie Horror Party", precioEntrada: 15, consumicionesIncluidas: 1, extra: "Premio al mejor disfraz" },
      nochevieja: { activa: true, nombreEvento: "Piccadilly NYE", precioEntrada: 30, consumicionesIncluidas: 2, extra: "Uvas y cotillón" },
      fallas: { activa: true, nombreEvento: "Ruzafa en Fallas", precioEntrada: 15, consumicionesIncluidas: 1, extra: "Fiesta en pleno barrio" }
    }
  },
  {
    id: 5,
    nombre: "La3 Club",
    zona: "Playa / Marina",
    direccion: "Carrer del Pare Porta, 2",
    coords: { lat: 39.4618, lng: -0.3321 },
    imagen: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800",
    musica: ["Techno", "Indie"],
    edadMinima: 18,
    dressCode: "Casual",
    valoracion: 4.5,
    precioNormal: { entrada: 14, consumicionesIncluidas: 1, copaExtra: 9 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Dark Techno Halloween", precioEntrada: 20, consumicionesIncluidas: 1, extra: "Lineup especial" },
      nochevieja: { activa: true, nombreEvento: "La3 NYE Marathon", precioEntrada: 35, consumicionesIncluidas: 2, extra: "Sesión extendida" },
      fallas: { activa: false }
    }
  },
  {
    id: 6,
    nombre: "Indiana Valencia",
    zona: "Centro",
    direccion: "Carrer de Sant Vicent Màrtir, 95",
    coords: { lat: 39.4675, lng: -0.3789 },
    imagen: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
    musica: ["Reggaeton", "Comercial"],
    edadMinima: 18,
    dressCode: "Arreglado",
    valoracion: 4.1,
    precioNormal: { entrada: 12, consumicionesIncluidas: 1, copaExtra: 9 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Indiana Terror Night", precioEntrada: 20, consumicionesIncluidas: 1, extra: "Decoración especial" },
      nochevieja: { activa: true, nombreEvento: "Nochevieja Centro", precioEntrada: 40, consumicionesIncluidas: 2, extra: "Cotillón" },
      fallas: { activa: true, nombreEvento: "Especial Mascletà & Noche", precioEntrada: 18, consumicionesIncluidas: 1, extra: "Fiesta fallera" }
    }
  },
  {
    id: 7,
    nombre: "Rumbo 144",
    zona: "Blasco Ibáñez",
    direccion: "Av. de Blasco Ibáñez, 144",
    coords: { lat: 39.4741, lng: -0.3442 },
    imagen: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=800",
    musica: ["Reggaeton", "Comercial"],
    edadMinima: 18,
    dressCode: "Casual / Arreglado",
    valoracion: 4.0,
    precioNormal: { entrada: 10, consumicionesIncluidas: 1, copaExtra: 7 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Halloween Universitario", precioEntrada: 15, consumicionesIncluidas: 1, extra: "Ofertas de grupo" },
      nochevieja: { activa: false },
      fallas: { activa: true, nombreEvento: "Fallas Blasco Ibáñez", precioEntrada: 12, consumicionesIncluidas: 1, extra: "Ambiente universitario" }
    }
  },
  {
    id: 8,
    nombre: "Radio City",
    zona: "El Carmen",
    direccion: "Carrer de Santa Teresa, 19",
    coords: { lat: 39.4748, lng: -0.3802 },
    imagen: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800",
    musica: ["Indie", "Comercial"],
    edadMinima: 18,
    dressCode: "Informal",
    valoracion: 4.3,
    precioNormal: { entrada: 8, consumicionesIncluidas: 1, copaExtra: 7 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Carmen Freak Show", precioEntrada: 12, consumicionesIncluidas: 1, extra: "Espectáculo y música" },
      nochevieja: { activa: true, nombreEvento: "Nochevieja en El Carmen", precioEntrada: 25, consumicionesIncluidas: 2, extra: "Ambiente alternativo" },
      fallas: { activa: true, nombreEvento: "Fallas en El Carmen", precioEntrada: 10, consumicionesIncluidas: 1, extra: "Noche en el centro histórico" }
    }
  },
  {
    id: 9,
    nombre: "Spook Club",
    zona: "Playa / Marina",
    direccion: "Carrera del Riu, 399 (Pinedo)",
    coords: { lat: 39.4239, lng: -0.3347 },
    imagen: "https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=800",
    musica: ["Techno"],
    edadMinima: 18,
    dressCode: "Casual",
    valoracion: 4.7,
    precioNormal: { entrada: 18, consumicionesIncluidas: 1, copaExtra: 10 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Spook Halloween Rave", precioEntrada: 28, consumicionesIncluidas: 1, extra: "Sesión electrónica especial" },
      nochevieja: { activa: true, nombreEvento: "Spook NYE Festival", precioEntrada: 40, consumicionesIncluidas: 2, extra: "Apertura hasta el amanecer" },
      fallas: { activa: true, nombreEvento: "Spook Fallas Techno", precioEntrada: 22, consumicionesIncluidas: 1, extra: "DJs invitados" }
    }
  },
  {
    id: 10,
    nombre: "Play Club Valencia",
    zona: "Ruzafa",
    direccion: "Carrer de Cuba, 8",
    coords: { lat: 39.4633, lng: -0.3752 },
    imagen: "https://images.unsplash.com/photo-1566417713940-fe7c737a9768?w=800",
    musica: ["Indie", "Comercial"],
    edadMinima: 18,
    dressCode: "Informal",
    valoracion: 4.4,
    precioNormal: { entrada: 10, consumicionesIncluidas: 1, copaExtra: 8 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Play Horror Pop", precioEntrada: 15, consumicionesIncluidas: 1, extra: "Dos salas con música distinta" },
      nochevieja: { activa: true, nombreEvento: "Nochevieja en Ruzafa", precioEntrada: 30, consumicionesIncluidas: 2, extra: "Cotillón" },
      fallas: { activa: true, nombreEvento: "Fallas Play Ruzafa", precioEntrada: 14, consumicionesIncluidas: 1, extra: "Hits e indie toda la noche" }
    }
  },
  {
    id: 11,
    nombre: "Nylon Club",
    zona: "Centro",
    direccion: "Gran Via de les Germanies, 31",
    coords: { lat: 39.4654, lng: -0.3758 },
    imagen: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800",
    musica: ["Indie", "Techno"],
    edadMinima: 18,
    dressCode: "Casual",
    valoracion: 4.3,
    precioNormal: { entrada: 10, consumicionesIncluidas: 1, copaExtra: 8 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Nylon Dark Night", precioEntrada: 15, consumicionesIncluidas: 1, extra: "Ambiente alternativo" },
      nochevieja: { activa: true, nombreEvento: "Nylon NYE", precioEntrada: 28, consumicionesIncluidas: 2, extra: "Cotillón incluido" },
      fallas: { activa: true, nombreEvento: "Fallas en Gran Vía", precioEntrada: 12, consumicionesIncluidas: 1, extra: "Sesión especial" }
    }
  },
  {
    id: 12,
    nombre: "L'Umbracle Terraza",
    zona: "Ciudad de las Artes",
    direccion: "Av. del Professor López Piñero, 5",
    coords: { lat: 39.4548, lng: -0.3542 },
    imagen: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
    musica: ["Comercial", "Reggaeton"],
    edadMinima: 21,
    dressCode: "Muy arreglado",
    valoracion: 4.6,
    precioNormal: { entrada: 18, consumicionesIncluidas: 1, copaExtra: 12 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Umbracle Haunted Garden", precioEntrada: 28, consumicionesIncluidas: 1, extra: "Terraza al aire libre" },
      nochevieja: { activa: true, nombreEvento: "Gala Nochevieja Umbracle", precioEntrada: 50, consumicionesIncluidas: 2, extra: "Acceso doble sala" },
      fallas: { activa: true, nombreEvento: "Fallas bajo las estrellas", precioEntrada: 22, consumicionesIncluidas: 1, extra: "Ambiente VIP" }
    }
  },
  {
    id: 13,
    nombre: "Oven Club",
    zona: "Centro",
    direccion: "Gran Via de les Germanies, 31",
    coords: { lat: 39.4653, lng: -0.3759 },
    imagen: "https://images.unsplash.com/photo-1571266028243-d220c6a8b0e5?w=800",
    musica: ["Techno"],
    edadMinima: 21,
    dressCode: "Casual",
    valoracion: 4.5,
    precioNormal: { entrada: 12, consumicionesIncluidas: 1, copaExtra: 9 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Oven Electronic Horror", precioEntrada: 18, consumicionesIncluidas: 1, extra: "Sonido clubbing" },
      nochevieja: { activa: true, nombreEvento: "Oven NYE Club", precioEntrada: 30, consumicionesIncluidas: 2, extra: "Sesión electrónica" },
      fallas: { activa: false }
    }
  },
  {
    id: 14,
    nombre: "Le Premier",
    zona: "Blasco Ibáñez",
    direccion: "Carrer del Doctor Manuel Candela, 21",
    coords: { lat: 39.4712, lng: -0.3498 },
    imagen: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800",
    musica: ["Reggaeton", "Comercial"],
    edadMinima: 18,
    dressCode: "Arreglado",
    valoracion: 4.1,
    precioNormal: { entrada: 12, consumicionesIncluidas: 1, copaExtra: 8 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Noche Universitaria Halloween", precioEntrada: 16, consumicionesIncluidas: 1, extra: "Fiesta temática" },
      nochevieja: { activa: true, nombreEvento: "Le Premier NYE", precioEntrada: 35, consumicionesIncluidas: 2, extra: "Cotillón" },
      fallas: { activa: true, nombreEvento: "Fallas Universitarias", precioEntrada: 14, consumicionesIncluidas: 1, extra: "Especial hits" }
    }
  },
  {
    id: 15,
    nombre: "Fox Congo",
    zona: "El Carmen",
    direccion: "Carrer dels Cavallers, 35",
    coords: { lat: 39.4765, lng: -0.3785 },
    imagen: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800",
    musica: ["Comercial", "Indie"],
    edadMinima: 18,
    dressCode: "Informal",
    valoracion: 4.2,
    precioNormal: { entrada: 8, consumicionesIncluidas: 1, copaExtra: 7 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Halloween en Cavallers", precioEntrada: 12, consumicionesIncluidas: 1, extra: "Entrada económica" },
      nochevieja: { activa: true, nombreEvento: "Fin de Año El Carmen", precioEntrada: 25, consumicionesIncluidas: 2, extra: "Cotillón" },
      fallas: { activa: true, nombreEvento: "Fallas El Carmen", precioEntrada: 10, consumicionesIncluidas: 1, extra: "Ambiente festivo" }
    }
  },
  {
    id: 16,
    nombre: "Barraca Music",
    zona: "Playa / Marina",
    direccion: "Carrer de la Barraca, 145 (El Palmar / Les Palmeres)",
    coords: { lat: 39.2612, lng: -0.2564 },
    imagen: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800",
    musica: ["Techno"],
    edadMinima: 18,
    dressCode: "Casual",
    valoracion: 4.7,
    precioNormal: { entrada: 18, consumicionesIncluidas: 1, copaExtra: 10 },
    fechasEspeciales: {
      halloween: { activa: true, nombreEvento: "Barraca Halloween Special", precioEntrada: 25, consumicionesIncluidas: 1, extra: "Templo del techno valenciano" },
      nochevieja: { activa: true, nombreEvento: "Barraca NYE", precioEntrada: 40, consumicionesIncluidas: 2, extra: "Maratón electrónica" },
      fallas: { activa: true, nombreEvento: "Barraca Fallas", precioEntrada: 22, consumicionesIncluidas: 1, extra: "Cartel especial" }
    }
  }
];