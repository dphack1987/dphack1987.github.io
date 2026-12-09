/**
 * BASE DE DATOS CENTRAL — Mapa Turístico del Quindío
 * Imágenes reales de anunciantes organizadas por categoría
 * Generado automáticamente con scripts/generate-data.js
 */

const MUNICIPIOS = [
  {
    "id": "armenia",
    "nombre": "Armenia",
    "emoji": "🏙️",
    "desc": "Capital del Quindío, ciudad de la eterna primavera.",
    "lat": 4.5339,
    "lng": -75.6811,
    "km": 0
  },
  {
    "id": "circasia",
    "nombre": "Circasia",
    "emoji": "🌿",
    "desc": "Pueblo patrimonial rodeado de cafetales y naturaleza.",
    "lat": 4.6167,
    "lng": -75.6333,
    "km": 14
  },
  {
    "id": "salento",
    "nombre": "Salento",
    "emoji": "☕",
    "desc": "El pueblo más antiguo del Quindío, corazón cafetero.",
    "lat": 4.6367,
    "lng": -75.5711,
    "km": 35
  },
  {
    "id": "filandia",
    "nombre": "Filandia",
    "emoji": "🎨",
    "desc": "Mirador del Quindío, artesanías y paisaje cultural.",
    "lat": 4.6736,
    "lng": -75.6547,
    "km": 28
  },
  {
    "id": "montenegro",
    "nombre": "Montenegro",
    "emoji": "🎢",
    "desc": "Sede del Parque del Café, turismo familiar.",
    "lat": 4.5667,
    "lng": -75.75,
    "km": 22
  },
  {
    "id": "quimbaya",
    "nombre": "Quimbaya",
    "emoji": "🌺",
    "desc": "Tierra de flores y tradición cafetera.",
    "lat": 4.6167,
    "lng": -75.7667,
    "km": 30
  },
  {
    "id": "calarca",
    "nombre": "Calarcá",
    "emoji": "🦋",
    "desc": "Ciudad de las acacias, puerta al Tolima.",
    "lat": 4.5167,
    "lng": -75.6333,
    "km": 8
  },
  {
    "id": "buenavista",
    "nombre": "Buenavista",
    "emoji": "🏔️",
    "desc": "Mirador natural con vistas al Valle del Cauca.",
    "lat": 4.7,
    "lng": -75.7167,
    "km": 45
  },
  {
    "id": "pijao",
    "nombre": "Pijao",
    "emoji": "🌄",
    "desc": "Pueblo slow food, tranquilidad y montaña.",
    "lat": 4.3333,
    "lng": -75.7,
    "km": 55
  },
  {
    "id": "cordoba",
    "nombre": "Córdoba",
    "emoji": "🌾",
    "desc": "Municipio cafetero de tradición y paisaje.",
    "lat": 4.7667,
    "lng": -75.65,
    "km": 38
  },
  {
    "id": "genova",
    "nombre": "Génova",
    "emoji": "🌊",
    "desc": "Biodiversidad y ecoturismo en el sur del Quindío.",
    "lat": 4.0167,
    "lng": -75.7667,
    "km": 80
  },
  {
    "id": "la-tebaida",
    "nombre": "La Tebaida",
    "emoji": "🌞",
    "desc": "Clima cálido, portal de entrada al Quindío.",
    "lat": 4.45,
    "lng": -75.7833,
    "km": 15
  }
];

const NEGOCIOS = [
  {
    "id": "cafe-la-terraza",
    "nombre": "Café La Terraza",
    "slug": "cafe-la-terraza",
    "categoria": "cafe",
    "tipo": "Café",
    "municipioId": "Armenia",
    "descripcion": "Tu café de origen, siempre fresco y delicioso. ¡Visítanos en la Plaza de Bolívar! Cll 20 entre Carreras 14 y 15. Abierto todos los días.",
    "descripcionLong": "Tu café de origen, siempre fresco y delicioso. ¡Visítanos en la Plaza de Bolívar! Cll 20 entre Carreras 14 y 15. Abierto todos los días.",
    "direccion": "¡Visítanos en la Plaza de Bolívar! Cll 20 entre Carreras 14 y 15",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Cafés",
      "Pastelería",
      "WiFi"
    ],
    "experiencias": [],
    "precioRango": "Desde $6.000",
    "telefono": "+57 316 446 9365",
    "whatsapp": "573164469365",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Café+La+Terraza+Armenia",
    "imagen": "./pautas_publicitarias/Tiendas_de_cafe/cafe_la_terraza.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Tiendas_de_cafe/cafe_la_terraza.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Café La Terraza",
      "Café",
      "cafe",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Tu café de origen, siempre fresco y delicioso. ¡Visítanos en la Plaza de Bolívar! Cll 20 entre Carreras 14 y 15. Abierto todos los días.",
    "municipio": "Armenia"
  },
  {
    "id": "cafe-sensorial",
    "nombre": "Café Sensorial",
    "slug": "cafe-sensorial",
    "categoria": "cafe",
    "tipo": "Café Especializado",
    "municipioId": "Armenia",
    "descripcion": "Tu historia en cada taza / Aroma, tradición. Medium Roast. Especialidades destacadas: Espresso | Latte | Cold Brew. Parque Fundadores — Local 07.",
    "descripcionLong": "Tu historia en cada taza / Aroma, tradición. Medium Roast. Especialidades destacadas: Espresso | Latte | Cold Brew. Parque Fundadores — Local 07.",
    "direccion": "Parque Fundadores – Local 07",
    "lat": 4.535,
    "lng": -75.685,
    "servicios": [
      "Cafés especiales",
      "Pastelería",
      "WiFi",
      "Catas"
    ],
    "experiencias": [],
    "precioRango": "Desde $8.000",
    "telefono": "+57 311 711 3473",
    "whatsapp": "573117113473",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Café+Sensorial+Armenia",
    "imagen": "./pautas_publicitarias/Tiendas_de_cafe/cafe_sensorial.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Tiendas_de_cafe/cafe_sensorial.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Café Sensorial",
      "Café Especializado",
      "cafe",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Tu historia en cada taza / Aroma, tradición. Medium Roast. Especialidades destacadas: Espresso | Latte | Cold Brew. Parque Fundadores — Local 07.",
    "municipio": "Armenia"
  },
  {
    "id": "cafeina-coffee-shop",
    "nombre": "Tienda de Café & Academia Cafeína",
    "slug": "cafeina-coffee-shop",
    "categoria": "cafe",
    "tipo": "Café y Academia",
    "municipioId": "Armenia",
    "descripcion": "Cafeína Coffee Shop. Tienda de café & academia. Capacitaciones personalizadas: barismo, catas y calidad del café, tostión, mantenimiento de máquinas, tienda de café especial. Calle 17N #10-30 Barrio El Nogal, Armenia, Quindío.",
    "descripcionLong": "Cafeína Coffee Shop. Tienda de café & academia. Capacitaciones personalizadas: barismo, catas y calidad del café, tostión, mantenimiento de máquinas, tienda de café especial. Calle 17N #10-30 Barrio El Nogal, Armenia, Quindío.",
    "direccion": "Calle 17N #10-30 Barrio El Nogal, Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.69,
    "servicios": [
      "Cafés especiales",
      "Capacitaciones en barismo",
      "Catas",
      "Mantenimiento de máquinas",
      "Tienda de café"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 317 439 3457",
    "whatsapp": "573174393457",
    "email": "cafeinacoffeeshop@gmail.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Cafeína+Coffee+Shop+Armenia",
    "imagen": "./pautas_publicitarias/Tiendas_de_cafe/tienda_de_cafe_y_academia_cafeina.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Tiendas_de_cafe/tienda_de_cafe_y_academia_cafeina.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Tienda de Café & Academia Cafeína",
      "Café y Academia",
      "cafe",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Cafeína Coffee Shop. Tienda de café & academia. Capacitaciones personalizadas: barismo, catas y calidad del café, tostión, mantenimiento de máquinas, tienda de café especial. Calle 17N #10-30 Barrio El Nogal, Armenia, Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "finca-la-alejandra-territorio-paisaje",
    "nombre": "Finca La Alejandra (Territorio Paisaje)",
    "slug": "finca-la-alejandra-territorio-paisaje",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "Quindío",
    "descripcion": "Recorrido Cacaotero. Tu experiencia con el chocolate. Un plan diferente en el Quindío. Deleita tus sentidos con el proceso del chocolate del árbol a la taza. Otros servicios de Territorio Paisaje: Alojamientos, Parques temáticos, Recorridos y Rutas Turísticas, Guianza y servicio de transporte.",
    "descripcionLong": "Recorrido Cacaotero. Tu experiencia con el chocolate. Un plan diferente en el Quindío. Deleita tus sentidos con el proceso del chocolate del árbol a la taza. Otros servicios de Territorio Paisaje: Alojamientos, Parques temáticos, Recorridos y Rutas Turísticas, Guianza y servicio de transporte.",
    "direccion": "Quindío",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 314 657 3393",
    "whatsapp": "573146573393",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [],
    "nivel": "premium",
    "palabrasClave": [
      "Finca La Alejandra (Territorio Paisaje)",
      "Negocio",
      "alojamiento",
      "Quindío",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Recorrido Cacaotero. Tu experiencia con el chocolate. Un plan diferente en el Quindío. Deleita tus sentidos con el proceso del chocolate del árbol a la taza. Otros servicios de Territorio Paisaje: Alojamientos, Parques temáticos, Recorridos y Rutas Turísticas, Guianza y servicio de transporte.",
    "municipio": "Quindío"
  },
  {
    "id": "finca_la_abundancia",
    "nombre": "Finca_la_abundancia",
    "slug": "finca_la_abundancia",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "armenia",
    "descripcion": "",
    "descripcionLong": "",
    "direccion": "",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "",
    "whatsapp": "",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "./pautantes/finca_la_abundancia/3.webp",
    "logo": "",
    "multimedia": {
      "fotos": [
        "./pautantes/finca_la_abundancia/3.webp",
        "./pautantes/finca_la_abundancia/WhatsApp Image 2026-07-20 at 16.20.21.jpeg",
        "./pautantes/finca_la_abundancia/WhatsApp Image 2026-07-20 at 16.20.22.jpeg",
        "./pautantes/finca_la_abundancia/WhatsApp Image 2026-07-20 at 16.37.07.jpeg"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/finca_la_abundancia/3.webp",
      "./pautantes/finca_la_abundancia/WhatsApp Image 2026-07-20 at 16.20.21.jpeg",
      "./pautantes/finca_la_abundancia/WhatsApp Image 2026-07-20 at 16.20.22.jpeg",
      "./pautantes/finca_la_abundancia/WhatsApp Image 2026-07-20 at 16.37.07.jpeg"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Finca_la_abundancia",
      "Negocio",
      "alojamiento",
      "armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "",
    "municipio": "armenia"
  },
  {
    "id": "hotel-lumina",
    "nombre": "Hotel Lumina",
    "slug": "hotel-lumina",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "armenia",
    "descripcion": "",
    "descripcionLong": "",
    "direccion": "",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "",
    "whatsapp": "",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "./pautantes/hotel-lumina/foto_habitacion_hotel_lumina.webp",
    "logo": "./pautantes/hotel-lumina/logo_hotel_lumina.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/hotel-lumina/foto_habitacion_hotel_lumina.webp",
        "./pautantes/hotel-lumina/logo_hotel_lumina.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/hotel-lumina/foto_habitacion_hotel_lumina.webp",
      "./pautantes/hotel-lumina/logo_hotel_lumina.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Hotel Lumina",
      "Negocio",
      "alojamiento",
      "armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "",
    "municipio": "armenia"
  },
  {
    "id": "hotel-palta",
    "nombre": "Hotel Palta",
    "slug": "hotel-palta",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "armenia",
    "descripcion": "",
    "descripcionLong": "",
    "direccion": "",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "",
    "whatsapp": "",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "",
    "logo": "./pautantes/hotel-palta/logo_palta_hotel.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/hotel-palta/logo_palta_hotel.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/hotel-palta/logo_palta_hotel.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Hotel Palta",
      "Negocio",
      "alojamiento",
      "armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "",
    "municipio": "armenia"
  },
  {
    "id": "lumina_hotel",
    "nombre": "Lumina_hotel",
    "slug": "lumina_hotel",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "armenia",
    "descripcion": "",
    "descripcionLong": "",
    "direccion": "",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "",
    "whatsapp": "",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "",
    "logo": "./pautantes/lumina_hotel/logo_lumina_hotel.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/lumina_hotel/logo_lumina_hotel.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/lumina_hotel/logo_lumina_hotel.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Lumina_hotel",
      "Negocio",
      "alojamiento",
      "armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "",
    "municipio": "armenia"
  },
  {
    "id": "mirador-encanto",
    "nombre": "Mirador Encanto",
    "slug": "mirador-encanto",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "armenia",
    "descripcion": "",
    "descripcionLong": "",
    "direccion": "",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "",
    "whatsapp": "",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "",
    "logo": "./pautantes/mirador-encanto/logo_mirador_encanto.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/mirador-encanto/logo_mirador_encanto.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/mirador-encanto/logo_mirador_encanto.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Mirador Encanto",
      "Negocio",
      "alojamiento",
      "armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "",
    "municipio": "armenia"
  },
  {
    "id": "parque_los_arrieros",
    "nombre": "Parque_los_arrieros",
    "slug": "parque_los_arrieros",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "armenia",
    "descripcion": "",
    "descripcionLong": "",
    "direccion": "",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "",
    "whatsapp": "",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "",
    "logo": "./pautantes/parque_los_arrieros/logo_parque_los_arr‪ieros.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/parque_los_arrieros/logo_parque_los_arr‪ieros.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/parque_los_arrieros/logo_parque_los_arr‪ieros.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Parque_los_arrieros",
      "Negocio",
      "alojamiento",
      "armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "",
    "municipio": "armenia"
  },
  {
    "id": "qinti-parque-en-la-montana",
    "nombre": "Q'inti (Parque en la Montaña)",
    "slug": "qinti-parque-en-la-montana",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "Córdoba",
    "descripcion": "Parque en la montaña con La Casa Cafetera al Revés y 17 estaciones para tomar fotografías.",
    "descripcionLong": "Parque en la montaña con La Casa Cafetera al Revés y 17 estaciones para tomar fotografías.",
    "direccion": "Córdoba, Quindío",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 312 6815139",
    "whatsapp": "573126815139",
    "email": "qintiparque@gmail.com",
    "url": "",
    "maps": "",
    "imagen": "",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [],
    "nivel": "premium",
    "palabrasClave": [
      "Q'inti (Parque en la Montaña)",
      "Negocio",
      "alojamiento",
      "Córdoba",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Parque en la montaña con La Casa Cafetera al Revés y 17 estaciones para tomar fotografías.",
    "municipio": "Córdoba"
  },
  {
    "id": "queso-y-cafe",
    "nombre": "Queso & Café",
    "slug": "queso-y-cafe",
    "categoria": "cafe",
    "tipo": "Café y snacks",
    "municipioId": "Armenia",
    "descripcion": "Armenia - Quindío • Tradición • ¡Llegamos a Laureles, Armenia! Ven y disfruta de los mejores pandebonos del mundo. Te esperamos en nuestra nueva sede: Calle 22 Norte Cra 14 - 28 Edificio Torre Ele local 1.",
    "descripcionLong": "Armenia - Quindío • Tradición • ¡Llegamos a Laureles, Armenia! Ven y disfruta de los mejores pandebonos del mundo. Te esperamos en nuestra nueva sede: Calle 22 Norte Cra 14 - 28 Edificio Torre Ele local 1.",
    "direccion": "Calle 22 Norte Cra 14 - 28 Edificio Torre Ele local 1",
    "lat": 4.54,
    "lng": -75.68,
    "servicios": [
      "Café",
      "Pandebonos",
      "Snacks",
      "WiFi"
    ],
    "experiencias": [],
    "precioRango": "Desde $5.000",
    "telefono": "+57 300 000 0103",
    "whatsapp": "5730000000103",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Queso+%26+Café+Armenia",
    "imagen": "./pautas_publicitarias/Tiendas_de_cafe/queso_y_cafe.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Tiendas_de_cafe/queso_y_cafe.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Queso & Café",
      "Café y snacks",
      "cafe",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Armenia - Quindío • Tradición • ¡Llegamos a Laureles, Armenia! Ven y disfruta de los mejores pandebonos del mundo. Te esperamos en nuestra nueva sede: Calle 22 Norte Cra 14 - 28 Edificio Torre Ele local 1.",
    "municipio": "Armenia"
  },
  {
    "id": "restaurante_el_roble",
    "nombre": "El Roble",
    "slug": "restaurante_el_roble",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "Armenia",
    "descripcion": "Ven a vivir El Roble. Comida típica con la mejor sazón en Armenia, Quindío.",
    "descripcionLong": "Ven a vivir El Roble. Comida típica con la mejor sazón en Armenia, Quindío.",
    "direccion": "Km 12 vía Armenia – Pereira",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 317 517 1403",
    "whatsapp": "573175171403",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [],
    "nivel": "premium",
    "palabrasClave": [
      "El Roble",
      "Negocio",
      "alojamiento",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Ven a vivir El Roble. Comida típica con la mejor sazón en Armenia, Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "turismo_panaca",
    "nombre": "Turismo_panaca",
    "slug": "turismo_panaca",
    "categoria": "alojamiento",
    "tipo": "Negocio",
    "municipioId": "armenia",
    "descripcion": "",
    "descripcionLong": "",
    "direccion": "",
    "servicios": [],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "",
    "whatsapp": "",
    "email": "",
    "url": "",
    "maps": "",
    "imagen": "./pautantes/turismo_panaca/foto_turismo_1.webp",
    "logo": "./pautantes/turismo_panaca/logo_turismo_panaca.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/turismo_panaca/foto_turismo_1.webp",
        "./pautantes/turismo_panaca/foto_turismo_2.webp",
        "./pautantes/turismo_panaca/foto_turismo_3.webp",
        "./pautantes/turismo_panaca/foto_turismo_4.webp",
        "./pautantes/turismo_panaca/logo_turismo_panaca.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/turismo_panaca/foto_turismo_1.webp",
      "./pautantes/turismo_panaca/foto_turismo_2.webp",
      "./pautantes/turismo_panaca/foto_turismo_3.webp",
      "./pautantes/turismo_panaca/foto_turismo_4.webp",
      "./pautantes/turismo_panaca/logo_turismo_panaca.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Turismo_panaca",
      "Negocio",
      "alojamiento",
      "armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "",
    "municipio": "armenia"
  },
  {
    "id": "anatolia",
    "nombre": "Anatolia",
    "slug": "anatolia",
    "categoria": "gastronomia",
    "tipo": "Restaurante",
    "municipioId": "Armenia",
    "descripcion": "Un encuentro de sabores en Quindío. Avenida 19 # 35 norte 41, Armenia, Quindío.",
    "descripcionLong": "Un encuentro de sabores en Quindío. Avenida 19 # 35 norte 41, Armenia, Quindío.",
    "direccion": "Avenida 19 # 35 norte 41, Armenia, Quindio",
    "lat": 4.54,
    "lng": -75.68,
    "servicios": [
      "Comida",
      "Reservas"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $30.000",
    "telefono": "+57 311 701 1653",
    "whatsapp": "573117011653",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Anatolia+Armenia",
    "imagen": "./pautas_publicitarias/Tiendas_de_cafe/anatolia.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Tiendas_de_cafe/anatolia.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Anatolia",
      "Restaurante",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Un encuentro de sabores en Quindío. Avenida 19 # 35 norte 41, Armenia, Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "cascadas-rio-verde",
    "nombre": "Reserva Natural Cascadas de Río Verde",
    "slug": "cascadas-rio-verde",
    "categoria": "sitio-turistico",
    "tipo": "Plan de pasadía turístico y ecoturismo",
    "municipioId": "Córdoba",
    "descripcion": "Incluye entrada a la reserva, póliza de accidentes, transporte en Willys desde Córdoba, recorrido experiencia, baño en las cascadas, acompañamiento permanente de un intérprete ambiental y cultural, guía de turismo, refrigerio y almuerzo. Operador aliado: Quindío Travel.",
    "descripcionLong": "Incluye entrada a la reserva, póliza de accidentes, transporte en Willys desde Córdoba, recorrido experiencia, baño en las cascadas, acompañamiento permanente de un intérprete ambiental y cultural, guía de turismo, refrigerio y almuerzo. Operador aliado: Quindío Travel.",
    "direccion": "Córdoba, Quindío",
    "lat": 4.7667,
    "lng": -75.65,
    "servicios": [
      "Senderismo",
      "Baños en cascadas",
      "Guía ambiental",
      "Transporte en Willys",
      "Refrigerio",
      "Almuerzo"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 317 442 6044",
    "whatsapp": "573174426044",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Reserva+Natural+Cascadas+de+Río+Verde+Cordoba",
    "imagen": "./pautas_publicitarias/atractivos_turisticos/cascadas_rio_verde.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/atractivos_turisticos/cascadas_rio_verde.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Reserva Natural Cascadas de Río Verde",
      "Plan de pasadía turístico y ecoturismo",
      "sitio-turistico",
      "Córdoba",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "TouristAttraction",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Incluye entrada a la reserva, póliza de accidentes, transporte en Willys desde Córdoba, recorrido experiencia, baño en las cascadas, acompañamiento permanente de un intérprete ambiental y cultural, guía de turismo, refrigerio y almuerzo. Operador aliado: Quindío Travel.",
    "municipio": "Córdoba"
  },
  {
    "id": "arepa-town",
    "nombre": "Classic Arepa Town Fast Food",
    "slug": "classic-arepa-town-fast-food",
    "categoria": "gastronomia",
    "tipo": "Comida rápida",
    "municipioId": "Armenia",
    "descripcion": "Calle 50 Containers de los naranjos local 10, Armenia, Colombia.",
    "descripcionLong": "Calle 50 Containers de los naranjos local 10, Armenia, Colombia.",
    "direccion": "Calle 50 Containers de los naranjos local 10, Armenia, Colombia",
    "lat": 4.52,
    "lng": -75.69,
    "servicios": [
      "Arepas",
      "Comida rápida",
      "Domicilios"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $15.000",
    "telefono": "+57 314 562 1785",
    "whatsapp": "573145621785",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Classic+Arepa+Town+Fast+Food+Armenia",
    "imagen": "./pautas_publicitarias/Comidas_Rapidas/arepa_town.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Comidas_Rapidas/arepa_town.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Classic Arepa Town Fast Food",
      "Comida rápida",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Calle 50 Containers de los naranjos local 10, Armenia, Colombia.",
    "municipio": "Armenia"
  },
  {
    "id": "complejo-soleden",
    "nombre": "Complejo Turístico y Deportivo Soledén",
    "slug": "complejo-soleden",
    "categoria": "sitio-turistico",
    "tipo": "Complejo recreativo y deportivo",
    "municipioId": "Armenia",
    "descripcion": "Pasa por todos los gustos y todas las edades. Pasaporte multiatracciones: piscinas, lago, tirolesa, almuerzo y refrigerio. Vigilado Supersubsidio.",
    "descripcionLong": "Pasa por todos los gustos y todas las edades. Pasaporte multiatracciones: piscinas, lago, tirolesa, almuerzo y refrigerio. Vigilado Supersubsidio.",
    "direccion": "Armenia, Quindío",
    "lat": 4.5448,
    "lng": -75.6863,
    "servicios": [
      "Piscinas",
      "Lago",
      "Tirolesa",
      "Almuerzo",
      "Refrigerio"
    ],
    "experiencias": [],
    "precioRango": "Pasaporte desde $13.600",
    "telefono": "+57 300 000 0099",
    "whatsapp": "5730000000099",
    "email": "",
    "url": "soleden.co",
    "maps": "https://soleden.co",
    "imagen": "./pautas_publicitarias/atractivos_turisticos/Complejo_Turístico_y_Deportivo_Soledén.webp",
    "logo": "./pautantes/complejo-soleden/logo_comfenalco_quindio.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/complejo-soleden/logo_comfenalco_quindio.webp",
        "./pautantes/complejo-soleden/logo_hotel_barranqueros.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/complejo-soleden/logo_comfenalco_quindio.webp",
      "./pautantes/complejo-soleden/logo_hotel_barranqueros.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Complejo Turístico y Deportivo Soledén",
      "Complejo recreativo y deportivo",
      "sitio-turistico",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "TouristAttraction",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Pasa por todos los gustos y todas las edades. Pasaporte multiatracciones: piscinas, lago, tirolesa, almuerzo y refrigerio. Vigilado Supersubsidio.",
    "municipio": "Armenia"
  },
  {
    "id": "dos-cielos-boutique",
    "nombre": "Dos Cielos Boutique de Licores",
    "slug": "dos-cielos-boutique-de-licores",
    "categoria": "gastronomia",
    "tipo": "Boutique de licores",
    "municipioId": "Armenia",
    "descripcion": "Carrera 14 # 14 Norte - 30, Armenia, Quindío.",
    "descripcionLong": "Carrera 14 # 14 Norte - 30, Armenia, Quindío.",
    "direccion": "Carrera 14 # 14Norte - 30, Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Venta de licores",
      "Degustaciones"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 302 347 8080",
    "whatsapp": "573023478080",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Dos+Cielos+Boutique+de+Licores+Armenia",
    "imagen": "./pautas_publicitarias/Cocteles_licores/boutique_licores_doscielos.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Cocteles_licores/boutique_licores_doscielos.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Dos Cielos Boutique de Licores",
      "Boutique de licores",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Carrera 14 # 14 Norte - 30, Armenia, Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "ecoparque-penas-blancas",
    "nombre": "Ecoparque Peñas Blancas",
    "slug": "ecoparque-penas-blancas",
    "categoria": "sitio-turistico",
    "tipo": "Ecoparque",
    "municipioId": "Calarcá",
    "descripcion": "Eco bachaco (alojamiento ancestral en superadobe, temperatura constante, sueño profundo y relajamiento total).",
    "descripcionLong": "Eco bachaco (alojamiento ancestral en superadobe, temperatura constante, sueño profundo y relajamiento total).",
    "direccion": "Calarcá, Quindío",
    "lat": 4.5,
    "lng": -75.63,
    "servicios": [
      "Alojamiento",
      "Senderismo",
      "Aventura",
      "Restaurante"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 310 396 7951",
    "whatsapp": "573103967951",
    "email": "",
    "url": "www.calarca.net/ecoparquepenasblancas",
    "maps": "https://www.calarca.net/ecoparquepenasblancas",
    "imagen": "./pautas_publicitarias/atractivos_turisticos/parque_los_arrieros.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/atractivos_turisticos/parque_los_arrieros.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Ecoparque Peñas Blancas",
      "Ecoparque",
      "sitio-turistico",
      "Calarcá",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "TouristAttraction",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Eco bachaco (alojamiento ancestral en superadobe, temperatura constante, sueño profundo y relajamiento total).",
    "municipio": "Calarcá"
  },
  {
    "id": "el-laberinto-mil-caminos",
    "nombre": "El Laberinto Mil Caminos",
    "slug": "el-laberinto-mil-caminos",
    "categoria": "sitio-turistico",
    "tipo": "Atracción turística / Laberinto",
    "municipioId": "Quimbaya",
    "descripcion": "Vereda Morelia Alta, Quimbaya, Quindío.",
    "descripcionLong": "Vereda Morelia Alta, Quimbaya, Quindío.",
    "direccion": "Vereda Morelia Alta, Quimbaya, Quindío",
    "lat": 4.6,
    "lng": -75.77,
    "servicios": [
      "Laberinto",
      "Senderos",
      "Fotografía"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 317 112 9239",
    "whatsapp": "573171129239",
    "email": "",
    "url": "www.laberintomilcaminos.com",
    "maps": "https://www.laberintomilcaminos.com",
    "imagen": "./pautas_publicitarias/atractivos_turisticos/parque_los_arrieros.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/atractivos_turisticos/parque_los_arrieros.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "El Laberinto Mil Caminos",
      "Atracción turística / Laberinto",
      "sitio-turistico",
      "Quimbaya",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "TouristAttraction",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Vereda Morelia Alta, Quimbaya, Quindío.",
    "municipio": "Quimbaya"
  },
  {
    "id": "finca-las-flores",
    "nombre": "Finca Las Flores",
    "slug": "finca-las-flores",
    "categoria": "sitio-turistico",
    "tipo": "Recorrido de cacao tradicional",
    "municipioId": "Génova",
    "descripcion": "Finca Las Flores, Vereda las Brisas, Génova, Quindío.",
    "descripcionLong": "Finca Las Flores, Vereda las Brisas, Génova, Quindío.",
    "direccion": "Finca Las Flores, Vereda las Brisas, Génova - Quindío",
    "lat": 4.0167,
    "lng": -75.7667,
    "servicios": [
      "Tour del cacao",
      "Taller de chocolate",
      "Degustación"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 320 955 5062",
    "whatsapp": "573209555062",
    "email": "larutadelcacaogenova@gmail.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Finca+Las+Flores+Genova",
    "imagen": "./pautas_publicitarias/atractivos_turisticos/quinti_casa_patasarriba.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/atractivos_turisticos/quinti_casa_patasarriba.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Finca Las Flores",
      "Recorrido de cacao tradicional",
      "sitio-turistico",
      "Génova",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "TouristAttraction",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Finca Las Flores, Vereda las Brisas, Génova, Quindío.",
    "municipio": "Génova"
  },
  {
    "id": "jardin-botanico-del-quindio",
    "nombre": "Jardín Botánico del Quindío",
    "slug": "jardin-botanico-del-quindio",
    "categoria": "sitio-turistico",
    "tipo": "Centro de investigación, educación y conservación ambiental",
    "municipioId": "Calarcá",
    "descripcion": "Avistamiento de aves endémicas, mariposas exóticas y escondidas, mariposario único. Av. Centenario No. 15-190, Calarcá, Quindío.",
    "descripcionLong": "Avistamiento de aves endémicas, mariposas exóticas y escondidas, mariposario único. Av. Centenario No. 15-190, Calarcá, Quindío.",
    "direccion": "Av. Centenario No. 15-190, Calarcá, Quindío",
    "lat": 4.5167,
    "lng": -75.6333,
    "servicios": [
      "Avistamiento de aves",
      "Mariposario",
      "Senderos",
      "Educación ambiental"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 310 404 5223",
    "whatsapp": "573104045223",
    "email": "comunicaciones@jardinbotanicoquindio.org",
    "url": "",
    "maps": "https://maps.google.com/?q=Jardín+Botánico+del+Quindío+Calarca",
    "imagen": "./pautas_publicitarias/atractivos_turisticos/Complejo_Turístico_y_Deportivo_Soledén.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/atractivos_turisticos/Complejo_Turístico_y_Deportivo_Soledén.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Jardín Botánico del Quindío",
      "Centro de investigación, educación y conservación ambiental",
      "sitio-turistico",
      "Calarcá",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "TouristAttraction",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Avistamiento de aves endémicas, mariposas exóticas y escondidas, mariposario único. Av. Centenario No. 15-190, Calarcá, Quindío.",
    "municipio": "Calarcá"
  },
  {
    "id": "john-chewing-food",
    "nombre": "John Chewing Food",
    "slug": "john-chewing-food",
    "categoria": "gastronomia",
    "tipo": "Comida rápida",
    "municipioId": "Armenia",
    "descripcion": "¡La Buena Comida Alegra la Vida! Antiguo Estadio San José, Frente a las canchas sintéticas local 1.",
    "descripcionLong": "¡La Buena Comida Alegra la Vida! Antiguo Estadio San José, Frente a las canchas sintéticas local 1.",
    "direccion": "Antiguo Estadio San Jose, Frente a las canchas sintéticas local 1",
    "lat": 4.53,
    "lng": -75.69,
    "servicios": [
      "Comida rápida",
      "Domicilios"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $18.000",
    "telefono": "+57 322 839 1293",
    "whatsapp": "573228391293",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=John+Chewing+Food+Armenia",
    "imagen": "./pautas_publicitarias/Comidas_Rapidas/jhon_chewing_food.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Comidas_Rapidas/jhon_chewing_food.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "John Chewing Food",
      "Comida rápida",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "¡La Buena Comida Alegra la Vida! Antiguo Estadio San José, Frente a las canchas sintéticas local 1.",
    "municipio": "Armenia"
  },
  {
    "id": "la-feria-del-platano",
    "nombre": "La Feria del Plátano",
    "slug": "la-feria-del-platano",
    "categoria": "gastronomia",
    "tipo": "Restaurante típico",
    "municipioId": "Armenia",
    "descripcion": "Sabor típico del Quindío. Platos destacados: sancocho de gallina, bandeja paisa, chuleta de cerdo. Sedes: Sagrada Familia - Privilegio Mall.",
    "descripcionLong": "Sabor típico del Quindío. Platos destacados: sancocho de gallina, bandeja paisa, chuleta de cerdo. Sedes: Sagrada Familia - Privilegio Mall.",
    "direccion": "Sede Sagrada Familia - Sede Privilegio Mall, Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Comida típica",
      "Domicilios",
      "Reservas"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $25.000",
    "telefono": "+57 316 480 5446",
    "whatsapp": "573164805446",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=La+Feria+del+Plátano+Armenia",
    "imagen": "./pautas_publicitarias/Gastronomia_tipica/restaurante_la_feria_del_platano.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Gastronomia_tipica/restaurante_la_feria_del_platano.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "La Feria del Plátano",
      "Restaurante típico",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Sabor típico del Quindío. Platos destacados: sancocho de gallina, bandeja paisa, chuleta de cerdo. Sedes: Sagrada Familia - Privilegio Mall.",
    "municipio": "Armenia"
  },
  {
    "id": "la-fogata-express",
    "nombre": "La Fogata Express",
    "slug": "la-fogata-express",
    "categoria": "gastronomia",
    "tipo": "Restaurante",
    "municipioId": "Circasia",
    "descripcion": "Circasia Roof Top, Centro Artesanal Plaza Principal, Piso 3.",
    "descripcionLong": "Circasia Roof Top, Centro Artesanal Plaza Principal, Piso 3.",
    "direccion": "CENTRO ARTESANAL PARQUE PRINCIPAL, PISO 3, CIRCASIA ROOF TOP",
    "lat": 4.6167,
    "lng": -75.6333,
    "servicios": [
      "Comida",
      "Cocteles"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $25.000",
    "telefono": "+57 310 214 7135",
    "whatsapp": "573102147135",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=La+Fogata+Express+Circasia",
    "imagen": "./pautas_publicitarias/Cocteles_licores/lafogata_circasia.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Cocteles_licores/lafogata_circasia.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "La Fogata Express",
      "Restaurante",
      "gastronomia",
      "Circasia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Circasia Roof Top, Centro Artesanal Plaza Principal, Piso 3.",
    "municipio": "Circasia"
  },
  {
    "id": "la-fogata-steak-house",
    "nombre": "La Fogata Steak House",
    "slug": "la-fogata-steak-house",
    "categoria": "gastronomia",
    "tipo": "Restaurante",
    "municipioId": "Armenia",
    "descripcion": "ESTD 1963. Av Bolívar 14N - 39, Armenia, Quindío.",
    "descripcionLong": "ESTD 1963. Av Bolívar 14N - 39, Armenia, Quindío.",
    "direccion": "AV BOLÍVAR 14N – 39, ARMENIA – QUINDÍO",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Carnes",
      "Parrilla",
      "Comida típica",
      "Reservas"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $30.000",
    "telefono": "+57 312 248 0291",
    "whatsapp": "573122480291",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=La+Fogata+Steak+House+Armenia",
    "imagen": "./pautas_publicitarias/Cocteles_licores/la_fogata.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Cocteles_licores/la_fogata.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "La Fogata Steak House",
      "Restaurante",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "ESTD 1963. Av Bolívar 14N - 39, Armenia, Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "la-pequena-granja-mama-lulu",
    "nombre": "La Pequeña Granja de Mamá Lulú",
    "slug": "la-pequena-granja-mama-lulu",
    "categoria": "sitio-turistico",
    "tipo": "Turismo académico y científico",
    "municipioId": "Quimbaya",
    "descripcion": "Turismo académico y científico, recorridos agroecológicos, posada nativa, restaurante típico y tienda artesanal. Vereda Palermo, Quimbaya, Quindío.",
    "descripcionLong": "Turismo académico y científico, recorridos agroecológicos, posada nativa, restaurante típico y tienda artesanal. Vereda Palermo, Quimbaya, Quindío.",
    "direccion": "Vereda Palermo, Quimbaya, Quindío, Colombia",
    "lat": 4.6167,
    "lng": -75.7667,
    "servicios": [
      "Recorridos agroecológicos",
      "Restaurante típico",
      "Posada nativa",
      "Tienda artesanal"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 311 389 4646",
    "whatsapp": "573113894646",
    "email": "granjaluluquimbaya@yahoo.es",
    "url": "www.granjamamalulu.com",
    "maps": "https://www.granjamamalulu.com",
    "imagen": "./pautas_publicitarias/atractivos_turisticos/recorrido_cacaotero.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/atractivos_turisticos/recorrido_cacaotero.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "La Pequeña Granja de Mamá Lulú",
      "Turismo académico y científico",
      "sitio-turistico",
      "Quimbaya",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "TouristAttraction",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Turismo académico y científico, recorridos agroecológicos, posada nativa, restaurante típico y tienda artesanal. Vereda Palermo, Quimbaya, Quindío.",
    "municipio": "Quimbaya"
  },
  {
    "id": "mostricos",
    "nombre": "MostRicos",
    "slug": "mostricos",
    "categoria": "gastronomia",
    "tipo": "Comida rápida",
    "municipioId": "Armenia",
    "descripcion": "Sede 1: Barrio Granada Cra 23e 11-84 Piso 2. Sede 2: Cra 14 21 Norte. Plato destacado: Bomba Nuclear.",
    "descripcionLong": "Sede 1: Barrio Granada Cra 23e 11-84 Piso 2. Sede 2: Cra 14 21 Norte. Plato destacado: Bomba Nuclear.",
    "direccion": "Sede 1: Barrio Granada Cra 23e 11-84 Piso 2. Sede 2: Cra 14 21 Norte",
    "lat": 4.54,
    "lng": -75.68,
    "servicios": [
      "Comida rápida",
      "Domicilios"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $20.000",
    "telefono": "+57 304 245 1420",
    "whatsapp": "573042451420",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=MostRicos+Armenia",
    "imagen": "./pautas_publicitarias/Comidas_Rapidas/mostricos.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Comidas_Rapidas/mostricos.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "MostRicos",
      "Comida rápida",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Sede 1: Barrio Granada Cra 23e 11-84 Piso 2. Sede 2: Cra 14 21 Norte. Plato destacado: Bomba Nuclear.",
    "municipio": "Armenia"
  },
  {
    "id": "recuca",
    "nombre": "Recuca",
    "slug": "recuca",
    "categoria": "sitio-turistico",
    "tipo": "Recorrido de cultura cafetera",
    "municipioId": "Calarcá",
    "descripcion": "Experiencia del café con visitas guiadas en Calarcá. Tours culturales sobre el proceso del café, historia de la región y tradiciones cafeteras.",
    "descripcionLong": "Experiencia del café con visitas guiadas en Calarcá. Tours culturales sobre el proceso del café, historia de la región y tradiciones cafeteras.",
    "direccion": "Calarcá - Quindío",
    "lat": 4.5167,
    "lng": -75.6333,
    "servicios": [
      "Tour del café",
      "Visitas guiadas",
      "Experiencia cultural",
      "Degustación"
    ],
    "experiencias": [],
    "precioRango": "Desde $70.000",
    "telefono": "+57 310 830 3779",
    "whatsapp": "573108303779",
    "email": "luchorecuca@hotmail.com",
    "url": "www.recuca.com",
    "maps": "https://maps.google.com/?q=Recuca+Calarca",
    "imagen": "./assets/images/paisajes/48159.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./assets/images/paisajes/48159.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Recuca",
      "Recorrido de cultura cafetera",
      "sitio-turistico",
      "Calarcá",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "TouristAttraction",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Experiencia del café con visitas guiadas en Calarcá. Tours culturales sobre el proceso del café, historia de la región y tradiciones cafeteras.",
    "municipio": "Calarcá"
  },
  {
    "id": "reina-querida",
    "nombre": "Reina Querida",
    "slug": "reina-querida",
    "categoria": "gastronomia",
    "tipo": "Piononos y cremas",
    "municipioId": "Armenia",
    "descripcion": "¡Ven! Esto te va a gustar... La mezcla ideal entre suavidad y dulzura ✨ Un rincón acogedor con sabor a tradición 🧡 Calle 22 Norte 14-40 Edificio Zona-L lc 6, Armenia, Quindío. Especialidad: piononos y cremas.",
    "descripcionLong": "¡Ven! Esto te va a gustar... La mezcla ideal entre suavidad y dulzura ✨ Un rincón acogedor con sabor a tradición 🧡 Calle 22 Norte 14-40 Edificio Zona-L lc 6, Armenia, Quindío. Especialidad: piononos y cremas.",
    "direccion": "Calle 22 Norte 14-40 Edificio Zona-L lc 6, Armenia, Quindio",
    "lat": 4.54,
    "lng": -75.68,
    "servicios": [
      "Postres",
      "Piononos",
      "Cremas",
      "Domicilios"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 300 000 0102",
    "whatsapp": "5730000000102",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Reina+Querida+Armenia",
    "imagen": "./pautas_publicitarias/postres_y_dulces/reina__querida.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/postres_y_dulces/reina__querida.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Reina Querida",
      "Piononos y cremas",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "¡Ven! Esto te va a gustar... La mezcla ideal entre suavidad y dulzura ✨ Un rincón acogedor con sabor a tradición 🧡 Calle 22 Norte 14-40 Edificio Zona-L lc 6, Armenia, Quindío. Especialidad: piononos y cremas.",
    "municipio": "Armenia"
  },
  {
    "id": "restaurante-magangue-altavista",
    "nombre": "Restaurante Magangué Altavista",
    "slug": "restaurante-magangue-altavista",
    "categoria": "gastronomia",
    "tipo": "Restaurante",
    "municipioId": "Armenia",
    "descripcion": "Calle 17 # 13 - 50 Segundo Piso, Por Calle Real, Armenia, Colombia.",
    "descripcionLong": "Calle 17 # 13 - 50 Segundo Piso, Por Calle Real, Armenia, Colombia.",
    "direccion": "Calle 17 # 13 - 50 Segundo Piso, Por Calle Real, Armenia, Colombia",
    "lat": 4.535,
    "lng": -75.68,
    "servicios": [
      "Comida",
      "Reservas",
      "Domicilios"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $28.000",
    "telefono": "+57 318 601 1957",
    "whatsapp": "573186011957",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Restaurante+Magangué+Altavista+Armenia",
    "imagen": "./pautas_publicitarias/comida_de_mar/restaurante_magangue.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/comida_de_mar/restaurante_magangue.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Restaurante Magangué Altavista",
      "Restaurante",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Calle 17 # 13 - 50 Segundo Piso, Por Calle Real, Armenia, Colombia.",
    "municipio": "Armenia"
  },
  {
    "id": "sandukes",
    "nombre": "SánDukes",
    "slug": "sandukes",
    "categoria": "gastronomia",
    "tipo": "Sanducheria",
    "municipioId": "Armenia",
    "descripcion": "¡Comiendo SANO Y delicioso! Menú sánduches: Encendido (costilla ahumada, miel-bbq, queso), Nevado (pollo desmechado en salsa blanca, queso), Ranchero (carne desmechada, tocino, chorizo, cheddar), Despeinado (carne desmechada, salsa de la casa, queso), Paisaje (pollo desmechado, verduras salteadas, queso), Hawaiano (piña calada, queso, jamón). Todos incluyen tomate, lechuga, pepino (excepto Hawaiano). Menú línea dulce: arequipe de maracuyá, arequipe de café, muffin de zanahoria (nueces, pasas, cubierta blanca), tarta de queso (receta española premiada).",
    "descripcionLong": "¡Comiendo SANO Y delicioso! Menú sánduches: Encendido (costilla ahumada, miel-bbq, queso), Nevado (pollo desmechado en salsa blanca, queso), Ranchero (carne desmechada, tocino, chorizo, cheddar), Despeinado (carne desmechada, salsa de la casa, queso), Paisaje (pollo desmechado, verduras salteadas, queso), Hawaiano (piña calada, queso, jamón). Todos incluyen tomate, lechuga, pepino (excepto Hawaiano). Menú línea dulce: arequipe de maracuyá, arequipe de café, muffin de zanahoria (nueces, pasas, cubierta blanca), tarta de queso (receta española premiada).",
    "direccion": "Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Sánduches",
      "Postres",
      "Domicilios"
    ],
    "experiencias": [],
    "precioRango": "Menú desde $12.000",
    "telefono": "+57 321 407 7605",
    "whatsapp": "573214077605",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=SánDukes+Armenia",
    "imagen": "./pautas_publicitarias/Comidas_Rapidas/sanduches_sandukes.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Comidas_Rapidas/sanduches_sandukes.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "SánDukes",
      "Sanducheria",
      "gastronomia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Restaurant",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "¡Comiendo SANO Y delicioso! Menú sánduches: Encendido (costilla ahumada, miel-bbq, queso), Nevado (pollo desmechado en salsa blanca, queso), Ranchero (carne desmechada, tocino, chorizo, cheddar), Despeinado (carne desmechada, salsa de la casa, queso), Paisaje (pollo desmechado, verduras salteadas, queso), Hawaiano (piña calada, queso, jamón). Todos incluyen tomate, lechuga, pepino (excepto Hawaiano). Menú línea dulce: arequipe de maracuyá, arequipe de café, muffin de zanahoria (nueces, pasas, cubierta blanca), tarta de queso (receta española premiada).",
    "municipio": "Armenia"
  },
  {
    "id": "artesanias-turron-y-cafe",
    "nombre": "Artesanías Turrón y Café",
    "slug": "artesanias-turron-y-cafe",
    "categoria": "artesanias",
    "tipo": "Artesanías",
    "municipioId": "Armenia",
    "descripcion": "Tienda de artesanía, bisutería y dulcería en Armenia.",
    "descripcionLong": "Tienda de artesanía, bisutería y dulcería en Armenia.",
    "direccion": "Cra 14 # 14-43 Armenia, Quindío - Colombia",
    "servicios": [
      "Artesanías",
      "Dulces",
      "Regalos"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 310 398 3619",
    "whatsapp": "573103983619",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Artesanías+Turrón+y+Café+Armenia",
    "imagen": "./pautas_publicitarias/artesanias/artesanias_turronycafe.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/artesanias/artesanias_turronycafe.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Artesanías Turrón y Café",
      "Artesanías",
      "artesanias",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Tienda de artesanía, bisutería y dulcería en Armenia.",
    "municipio": "Armenia"
  },
  {
    "id": "buen-vuelo-tours",
    "nombre": "Buen Vuelo Tours",
    "slug": "buen-vuelo-tours",
    "categoria": "agencia",
    "tipo": "Agencia de viajes y turismo",
    "municipioId": "Armenia",
    "descripcion": "Agencia de viajes y turismo en Armenia, Quindío.",
    "descripcionLong": "Agencia de viajes y turismo en Armenia, Quindío.",
    "direccion": "Armenia, Quindío",
    "servicios": [
      "Tours",
      "Reservas",
      "Transporte",
      "Asesoría"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 301 204 2819",
    "whatsapp": "573012042819",
    "email": "reservas@buenvuelotours.com",
    "url": "www.buenvuelotours.com",
    "maps": "https://maps.google.com/?q=Buen+Vuelo+Tours+Armenia",
    "imagen": "./pautas_publicitarias/agencias_de_turismo/buen_vuelo_tours.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/agencias_de_turismo/buen_vuelo_tours.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Buen Vuelo Tours",
      "Agencia de viajes y turismo",
      "agencia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Agencia de viajes y turismo en Armenia, Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "camino-al-futbol",
    "nombre": "Camino al Fútbol",
    "slug": "camino-al-futbol",
    "categoria": "deporte",
    "tipo": "Formación deportiva",
    "municipioId": "Armenia",
    "descripcion": "Formación deportiva de alto nivel / Formación integral. Formación, espíritu y valores.",
    "descripcionLong": "Formación deportiva de alto nivel / Formación integral. Formación, espíritu y valores.",
    "direccion": "Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Formación deportiva",
      "Entrenamientos",
      "Valores"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 316 402 6653",
    "whatsapp": "573164026653",
    "email": "caminoalfutbolarmenia@gmail.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Camino+al+Fútbol+Armenia",
    "imagen": "./pautas_publicitarias/Deportes_y_entretenimiento/camino_al_futbol.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Deportes_y_entretenimiento/camino_al_futbol.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Camino al Fútbol",
      "Formación deportiva",
      "deporte",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Formación deportiva de alto nivel / Formación integral. Formación, espíritu y valores.",
    "municipio": "Armenia"
  },
  {
    "id": "centro-comercial-sansur",
    "nombre": "Centro Comercial SanSur",
    "slug": "centro-comercial-sansur",
    "categoria": "quindio-comercial",
    "tipo": "Centro comercial",
    "municipioId": "Armenia",
    "descripcion": "Eventos y promociones para toda la familia. Cra 18 # 59-37, Armenia, Quindío.",
    "descripcionLong": "Eventos y promociones para toda la familia. Cra 18 # 59-37, Armenia, Quindío.",
    "direccion": "Cra 18 # 59-37, Armenia, Quindío",
    "lat": 4.52,
    "lng": -75.69,
    "servicios": [
      "Moda",
      "Calzado",
      "Belleza",
      "Tecnología",
      "Comida",
      "Café",
      "Juegos",
      "Supermercado",
      "Cajeros"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 304 610 2606",
    "whatsapp": "573046102606",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Centro+Comercial+SanSur+Armenia",
    "imagen": "./pautas_publicitarias/Centros_Comerciales/centro_comercial_sansur.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Centros_Comerciales/centro_comercial_sansur.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Centro Comercial SanSur",
      "Centro comercial",
      "quindio-comercial",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Eventos y promociones para toda la familia. Cra 18 # 59-37, Armenia, Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "ceramicas-el-alfarero",
    "nombre": "Cerámicas El Alfarero",
    "slug": "ceramicas-el-alfarero",
    "categoria": "artesanias",
    "tipo": "Artesanía",
    "municipioId": "Circasia",
    "descripcion": "Taller de alfarería en Circasia: modela tu propia vasija en arcilla y llévate un recuerdo hecho por tus manos, arte y cultura del Quindío.",
    "descripcionLong": "Puesto de alfarería en el Centro Artesanal Plaza de Bolívar, Circasia.",
    "direccion": "Centro Artesanal Plaza de Bolívar, Circasia - Quindío",
    "servicios": [
      "Cerámica",
      "Piezas de barro",
      "Clases"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 320 617 8498",
    "whatsapp": "573206178498",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Cerámicas+El+Alfarero+Circasia",
    "imagen": "./pautas_publicitarias/artesanias/ceramicas_alfarero.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/artesanias/ceramicas_alfarero.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Cerámicas El Alfarero",
      "Artesanía",
      "artesanias",
      "Circasia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Taller de alfarería en Circasia: modela tu propia vasija en arcilla y llévate un recuerdo hecho por tus manos, arte y cultura del Quindío.",
    "municipio": "Circasia"
  },
  {
    "id": "confia-seguros",
    "nombre": "Confia Seguros",
    "slug": "confia-seguros",
    "categoria": "seguro",
    "tipo": "Seguros",
    "municipioId": "Armenia",
    "descripcion": "Respaldo y Tranquilidad. Nombre de la asesora: DIANA MARÍA PRIETO CORREA. Cargo: Asesora en Gestión, Tendencias y Riesgos.",
    "descripcionLong": "Respaldo y Tranquilidad. Nombre de la asesora: DIANA MARÍA PRIETO CORREA. Cargo: Asesora en Gestión, Tendencias y Riesgos.",
    "direccion": "Armenia, Quindío",
    "lat": 4.534,
    "lng": -75.681,
    "servicios": [
      "Seguros de vida",
      "Seguros de automóvil",
      "Seguros de salud",
      "Asesoría en riesgos"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 315 486 1761",
    "whatsapp": "573154861761",
    "email": "diana.prieto@asesorsura.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Confia+Seguros+Armenia",
    "imagen": "./pautas_publicitarias/seguros/seguros_confia.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/seguros/seguros_confia.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Confia Seguros",
      "Seguros",
      "seguro",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Respaldo y Tranquilidad. Nombre de la asesora: DIANA MARÍA PRIETO CORREA. Cargo: Asesora en Gestión, Tendencias y Riesgos.",
    "municipio": "Armenia"
  },
  {
    "id": "diana-seguros",
    "nombre": "Diana Seguros de Viaje",
    "slug": "diana-seguros",
    "categoria": "seguro",
    "tipo": "Seguro de Viaje",
    "municipioId": "Armenia",
    "descripcion": "Seguros de viaje para turistas nacionales e internacionales. Protege tu aventura en el Quindío.",
    "descripcionLong": "Seguros de viaje para turistas nacionales e internacionales. Protege tu aventura en el Quindío.",
    "direccion": "Armenia, Quindío",
    "lat": 4.534,
    "lng": -75.681,
    "servicios": [
      "Seguro médico",
      "Asistencia 24h",
      "Cancelación",
      "Equipaje"
    ],
    "experiencias": [],
    "precioRango": "Desde $15.000/día",
    "telefono": "+57 300 000 0025",
    "whatsapp": "5730000000025",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Diana+Seguros+Armenia",
    "imagen": "./assets/images/decoraciones/2151973988.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./assets/images/decoraciones/2151973988.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Diana Seguros de Viaje",
      "Seguro de Viaje",
      "seguro",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Seguros de viaje para turistas nacionales e internacionales. Protege tu aventura en el Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "joselu-transporte",
    "nombre": "Joselu Transporte y Turismo",
    "slug": "joselu-transporte",
    "categoria": "transporte",
    "tipo": "Transporte turístico",
    "municipioId": "Armenia",
    "descripcion": "¿A dónde quieres ir hoy?",
    "descripcionLong": "¿A dónde quieres ir hoy?",
    "direccion": "Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Transporte turístico",
      "Transporte privado",
      "Turismo"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 302 215 3132",
    "whatsapp": "573022153132",
    "email": "gerenciajoselu@gmail.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Joselu+Transporte+y+Turismo",
    "imagen": "./pautas_publicitarias/Transportes/transportes_joselu.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Transportes/transportes_joselu.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Joselu Transporte y Turismo",
      "Transporte turístico",
      "transporte",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "¿A dónde quieres ir hoy?",
    "municipio": "Armenia"
  },
  {
    "id": "juan-arrubla",
    "nombre": "Juan Arrubla",
    "slug": "juan-arrubla",
    "categoria": "guia",
    "tipo": "Guía turístico",
    "municipioId": "Armenia",
    "descripcion": "Guía de turismo local en Armenia y alrededores.",
    "descripcionLong": "Guía de turismo local en Armenia y alrededores.",
    "direccion": "Armenia - Quindío - Colombia",
    "servicios": [
      "Guianza",
      "Tours",
      "Rutas personalizadas"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 321 899 5839",
    "whatsapp": "573218995839",
    "email": "cuyabrito2@gmail.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Juan+Arrubla+Armenia",
    "imagen": "./pautas_publicitarias/agencias_de_turismo/juan_arrubla.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/agencias_de_turismo/juan_arrubla.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Juan Arrubla",
      "Guía turístico",
      "guia",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Guía de turismo local en Armenia y alrededores.",
    "municipio": "Armenia"
  },
  {
    "id": "mocca-aventura-y-cafe",
    "nombre": "Mocca Aventura y Café",
    "slug": "mocca-aventura-y-cafe",
    "categoria": "transporte",
    "tipo": "Operadora y transporte turístico",
    "municipioId": "Armenia",
    "descripcion": "Operadora y transporte turístico. Somos una operadora turística y de transporte del eje cafetero, donde cada tour es a través del corazón del eje.",
    "descripcionLong": "Operadora y transporte turístico. Somos una operadora turística y de transporte del eje cafetero, donde cada tour es a través del corazón del eje.",
    "direccion": "Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Transporte turístico",
      "Tours",
      "Guías"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 311 704 3170",
    "whatsapp": "573117043170",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Mocca+Aventura+y+Café",
    "imagen": "./pautas_publicitarias/Transportes/transportes_mocca.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Transportes/transportes_mocca.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Mocca Aventura y Café",
      "Operadora y transporte turístico",
      "transporte",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Operadora y transporte turístico. Somos una operadora turística y de transporte del eje cafetero, donde cada tour es a través del corazón del eje.",
    "municipio": "Armenia"
  },
  {
    "id": "orquesta-quinta-base",
    "nombre": "Orquesta Quinta Base",
    "slug": "orquesta-quinta-base",
    "categoria": "entretenimiento",
    "tipo": "Orquesta",
    "municipioId": "Armenia",
    "descripcion": "SU EVENTO MERECE LO MEJOR NOSOTROS LO TENEMOS. ORQUESTA QUINTA BASE.",
    "descripcionLong": "SU EVENTO MERECE LO MEJOR NOSOTROS LO TENEMOS. ORQUESTA QUINTA BASE.",
    "direccion": "Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Música en vivo",
      "Eventos"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 313 683 3186",
    "whatsapp": "573136833186",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Orquesta+Quinta+Base+Armenia",
    "imagen": "./pautas_publicitarias/grupos_musicales/orquesta_quinta_base.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/grupos_musicales/orquesta_quinta_base.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Orquesta Quinta Base",
      "Orquesta",
      "entretenimiento",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "SU EVENTO MERECE LO MEJOR NOSOTROS LO TENEMOS. ORQUESTA QUINTA BASE.",
    "municipio": "Armenia"
  },
  {
    "id": "radio-taxi-quindio",
    "nombre": "Radio Taxi del Quindío",
    "slug": "radio-taxi-quindio",
    "categoria": "transporte",
    "tipo": "Taxi",
    "municipioId": "Armenia",
    "descripcion": "Desde 1991. Pide un taxi a cualquier hora del día 24/7. Descarga la app en App Store y Google Play.",
    "descripcionLong": "Desde 1991. Pide un taxi a cualquier hora del día 24/7. Descarga la app en App Store y Google Play.",
    "direccion": "Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Taxi 24h",
      "App de taxi",
      "Transporte seguro"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 311 542 2222",
    "whatsapp": "573115422222",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Radio+Taxi+del+Quindío",
    "imagen": "./pautas_publicitarias/Transportes/radio_taxi.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Transportes/radio_taxi.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Radio Taxi del Quindío",
      "Taxi",
      "transporte",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Desde 1991. Pide un taxi a cualquier hora del día 24/7. Descarga la app en App Store y Google Play.",
    "municipio": "Armenia"
  },
  {
    "id": "transportes-union-cafetera",
    "nombre": "Transportes Unión Cafetera",
    "slug": "transportes-union-cafetera",
    "categoria": "transporte",
    "tipo": "Transporte",
    "municipioId": "Armenia",
    "descripcion": "Transequin - Unión Cafetera. RNT 65574. Expertos en transporte / Afíliate a nuestro Parque Automotor. Servicios: transporte escolar, empresarial, de salud y transporte de turismo. Vigilado SuperTransporte.",
    "descripcionLong": "Transequin - Unión Cafetera. RNT 65574. Expertos en transporte / Afíliate a nuestro Parque Automotor. Servicios: transporte escolar, empresarial, de salud y transporte de turismo. Vigilado SuperTransporte.",
    "direccion": "Armenia, Quindío",
    "lat": 4.53,
    "lng": -75.68,
    "servicios": [
      "Transporte escolar",
      "Transporte empresarial",
      "Transporte de salud",
      "Transporte turístico"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 300 590 8383",
    "whatsapp": "573005908383",
    "email": "secretariatransequin@gmail.com",
    "url": "www.unioncafetera.com",
    "maps": "https://www.unioncafetera.com",
    "imagen": "./pautas_publicitarias/Transportes/transportes_union_cafetera.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Transportes/transportes_union_cafetera.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Transportes Unión Cafetera",
      "Transporte",
      "transporte",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Transequin - Unión Cafetera. RNT 65574. Expertos en transporte / Afíliate a nuestro Parque Automotor. Servicios: transporte escolar, empresarial, de salud y transporte de turismo. Vigilado SuperTransporte.",
    "municipio": "Armenia"
  },
  {
    "id": "unicentro-armenia",
    "nombre": "Unicentro Armenia",
    "slug": "unicentro-armenia",
    "categoria": "quindio-comercial",
    "tipo": "Centro comercial",
    "municipioId": "Armenia",
    "descripcion": "Un espacio para tod@s.",
    "descripcionLong": "Un espacio para tod@s.",
    "direccion": "Armenia, Quindío",
    "lat": 4.55,
    "lng": -75.68,
    "servicios": [
      "Moda",
      "Calzado",
      "Belleza",
      "Tecnología",
      "Comida",
      "Café",
      "Juegos",
      "Supermercado",
      "Cajeros"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 300 000 0101",
    "whatsapp": "5730000000101",
    "email": "",
    "url": "WWW.UNICENTRODEARMENIA.COM",
    "maps": "https://www.unicentrodearmenia.com",
    "imagen": "./pautas_publicitarias/Centros_Comerciales/centro_comercial_unicentro.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Centros_Comerciales/centro_comercial_unicentro.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Unicentro Armenia",
      "Centro comercial",
      "quindio-comercial",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "LocalBusiness",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Un espacio para tod@s.",
    "municipio": "Armenia"
  },
  {
    "id": "alma-nativa-hotel-campestre",
    "nombre": "Alma Nativa Hotel Campestre",
    "slug": "alma-nativa-hotel-campestre",
    "categoria": "alojamiento",
    "tipo": "Hotel campestre",
    "municipioId": "Calarcá",
    "descripcion": "Reconecta contigo. Calarcá vía Barcelona, Vereda La Albania.",
    "descripcionLong": "Reconecta contigo. Calarcá vía Barcelona, Vereda La Albania.",
    "direccion": "Calarcá Vía Barcelona, Vereda La Albania",
    "lat": 4.52,
    "lng": -75.61,
    "servicios": [
      "Habitaciones familiares",
      "Habitaciones dobles",
      "Habitaciones luxury"
    ],
    "experiencias": [],
    "precioRango": "Desde $580.000/noche",
    "telefono": "+57 310 575 2469",
    "whatsapp": "573105752469",
    "email": "",
    "url": "www.hotelcampestrealmanativa.com",
    "maps": "https://maps.google.com/?q=Alma+Nativa+Hotel+Campestre+Calarca",
    "imagen": "./pautas_publicitarias/Alquiler_de_fincas_quindio/hotel_alma_nativa.webp",
    "logo": "./pautantes/alma-nativa-hotel-campestre/logo_alma_nativa.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/alma-nativa-hotel-campestre/foto_casa.webp",
        "./pautantes/alma-nativa-hotel-campestre/foto_comedor.webp",
        "./pautantes/alma-nativa-hotel-campestre/foto_habitacion.webp",
        "./pautantes/alma-nativa-hotel-campestre/foto_piscina.webp",
        "./pautantes/alma-nativa-hotel-campestre/foto_recepcion.webp",
        "./pautantes/alma-nativa-hotel-campestre/logo_alma_nativa.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/alma-nativa-hotel-campestre/foto_casa.webp",
      "./pautantes/alma-nativa-hotel-campestre/foto_comedor.webp",
      "./pautantes/alma-nativa-hotel-campestre/foto_habitacion.webp",
      "./pautantes/alma-nativa-hotel-campestre/foto_piscina.webp",
      "./pautantes/alma-nativa-hotel-campestre/foto_recepcion.webp",
      "./pautantes/alma-nativa-hotel-campestre/logo_alma_nativa.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Alma Nativa Hotel Campestre",
      "Hotel campestre",
      "alojamiento",
      "Calarcá",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Reconecta contigo. Calarcá vía Barcelona, Vereda La Albania.",
    "municipio": "Calarcá"
  },
  {
    "id": "casa-campestre-la-cosecha",
    "nombre": "Casa Campestre La Cosecha",
    "slug": "casa-campestre-la-cosecha",
    "categoria": "alojamiento",
    "tipo": "Casa campestre",
    "municipioId": "Pueblo Tapao",
    "descripcion": "Km 2.4 vía Armenia - Pueblo Tapao, Quindío.",
    "descripcionLong": "Km 2.4 vía Armenia - Pueblo Tapao, Quindío.",
    "direccion": "Km 2.4 vía Armenia - Pueblo Tapao, Quindío",
    "lat": 4.4923,
    "lng": -75.7153,
    "servicios": [
      "Alojamiento",
      "Jardín",
      "Desayuno"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 315 699 9060",
    "whatsapp": "573156999060",
    "email": "casacampestrelacosecha@gmail.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Casa+Campestre+La+Cosecha+Quindio",
    "imagen": "./pautas_publicitarias/Alquiler_de_fincas_quindio/casa_campestre_lacosecha.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Alquiler_de_fincas_quindio/casa_campestre_lacosecha.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Casa Campestre La Cosecha",
      "Casa campestre",
      "alojamiento",
      "Pueblo Tapao",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Km 2.4 vía Armenia - Pueblo Tapao, Quindío.",
    "municipio": "Pueblo Tapao"
  },
  {
    "id": "finca-cafetera-el-ocaso",
    "nombre": "Finca Cafetera El Ocaso",
    "slug": "finca-cafetera-el-ocaso",
    "categoria": "alojamiento",
    "tipo": "Finca cafetera",
    "municipioId": "salento",
    "descripcion": "Emblemática finca cafetera en funcionamiento rodeada por los imponentes paisajes del Quindío y arquitectura tradicional de la colonización antioqueña. Ofrece experiencias inmersivas de turismo vivencial, caficultura sostenible y alojamiento rural en un entorno natural único.",
    "descripcionLong": "Emblemática finca cafetera en funcionamiento rodeada por los imponentes paisajes del Quindío y arquitectura tradicional de la colonización antioqueña. Ofrece experiencias inmersivas de turismo vivencial, caficultura sostenible y alojamiento rural en un entorno natural único.",
    "direccion": "Vereda Palestina, Kilómetro 3.8 vía Salento (costado derecho después de la cancha de baloncesto), Salento, Quindío",
    "lat": 4.6374,
    "lng": -75.5699,
    "servicios": [
      "Tour del café tradicional",
      "Coffee tour premium",
      "Alojamiento rural",
      "Desayuno típico"
    ],
    "experiencias": [
      {
        "titulo": "Coffee Tour Tradicional",
        "duracion": "1 hora y 30 minutos",
        "precio": "Desde $60.000 COP",
        "detalle": "Recorrido guiado por plantaciones, proceso de beneficio (despulpado, lavado y secado artesanal), estación de compostaje y degustación de café sostenible de la finca."
      },
      {
        "titulo": "Coffee Tour Premium",
        "duracion": "Aprox. 3 horas",
        "precio": "Desde $120.000 COP",
        "detalle": "Inmersión profunda en la caficultura, visita a la zona de tostado y sesión sensorial avanzada / cata técnica de cafés especiales."
      },
      {
        "titulo": "Alojamiento Rural",
        "duracion": "Estadía por noche",
        "precio": "Consultar disponibilidad",
        "detalle": "Hospedaje en auténtica casa típica cafetera con comodidades tradicionales, avistamiento de fauna y flora local."
      }
    ],
    "precioRango": "Desde $60.000",
    "telefono": "+57 312 298 668",
    "whatsapp": "57312298668",
    "email": "contacto@fincaelocasosalento.com",
    "url": "https://web.fincaelocasosalento.com/",
    "maps": "https://maps.google.com/?q=Finca+El+Ocaso+Salento",
    "imagen": "./pautantes/finca-cafetera-el-ocaso/foto_casa_ocaso.webp",
    "logo": "./pautantes/finca-cafetera-el-ocaso/logo_ocaso.webp",
    "multimedia": {
      "fotos": [
        "foto_casa_ocaso.webp"
      ],
      "videos": [
        "https://www.youtube.com/watch?v=uE5cEDRVIhA"
      ]
    },
    "galeria": [
      "foto_casa_ocaso.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Finca Cafetera El Ocaso",
      "Finca cafetera",
      "alojamiento",
      "salento",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Emblemática finca cafetera en funcionamiento rodeada por los imponentes paisajes del Quindío y arquitectura tradicional de la colonización antioqueña. Ofrece experiencias inmersivas de turismo vivencial, caficultura sostenible y alojamiento rural en un entorno natural único.",
    "municipio": "salento"
  },
  {
    "id": "hacienda-moraleja",
    "nombre": "Hacienda Moraleja",
    "slug": "hacienda-moraleja",
    "categoria": "alojamiento",
    "tipo": "Hacienda / Alojamiento",
    "municipioId": "Calarcá",
    "descripcion": "Restaurante, glamping, alojamiento, eventos y noche romántica. Km 7 vía Calarcá / Barcelona.",
    "descripcionLong": "Restaurante, glamping, alojamiento, eventos y noche romántica. Km 7 vía Calarcá / Barcelona.",
    "direccion": "Km 7 Vía Calarcá / Barcelona",
    "lat": 4.53,
    "lng": -75.62,
    "servicios": [
      "Restaurante",
      "Glamping",
      "Alojamiento",
      "Eventos"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 320 683 4432",
    "whatsapp": "573206834432",
    "email": "haciendamoraleja@gmail.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Hacienda+Moraleja+Calarca",
    "imagen": "./pautas_publicitarias/Alquiler_de_fincas_quindio/hacienda_moraleja.webp",
    "logo": "./pautantes/hacienda-moraleja/logo_hacienda_moraleja.webp",
    "multimedia": {
      "fotos": [
        "./pautantes/hacienda-moraleja/logo_hacienda_moraleja.webp"
      ],
      "videos": []
    },
    "galeria": [
      "./pautantes/hacienda-moraleja/logo_hacienda_moraleja.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Hacienda Moraleja",
      "Hacienda / Alojamiento",
      "alojamiento",
      "Calarcá",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Restaurante, glamping, alojamiento, eventos y noche romántica. Km 7 vía Calarcá / Barcelona.",
    "municipio": "Calarcá"
  },
  {
    "id": "hotel-cafe-cafe",
    "nombre": "Hotel Café Café Campestre",
    "slug": "hotel-cafe-cafe",
    "categoria": "alojamiento",
    "tipo": "Hotel campestre",
    "municipioId": "Armenia",
    "descripcion": "Tradición, naturaleza y confort en el Quindío.",
    "descripcionLong": "Tradición, naturaleza y confort en el Quindío.",
    "direccion": "Armenia, Quindío",
    "lat": 4.5401,
    "lng": -75.6912,
    "servicios": [
      "Habitaciones",
      "WiFi",
      "Desayuno",
      "Parqueadero"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 311 418 7558",
    "whatsapp": "573114187558",
    "email": "",
    "url": "www.hotelcampestrecafecafe.com",
    "maps": "https://maps.google.com/?q=Hotel+Café+Café+Campestre+Quindio",
    "imagen": "./pautas_publicitarias/Alquiler_de_fincas_quindio/hotel_cafe_cafe_campestre.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Alquiler_de_fincas_quindio/hotel_cafe_cafe_campestre.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Hotel Café Café Campestre",
      "Hotel campestre",
      "alojamiento",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Tradición, naturaleza y confort en el Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "hotel-delirio-campestre",
    "nombre": "Hotel Delirio Campestre Quindío",
    "slug": "hotel-delirio-campestre",
    "categoria": "alojamiento",
    "tipo": "Hotel campestre",
    "municipioId": "Montenegro",
    "descripcion": "Km 1 vía Montenegro, Parque del Café, Montenegro, Quindío.",
    "descripcionLong": "Km 1 vía Montenegro, Parque del Café, Montenegro, Quindío.",
    "direccion": "Km 1 via Montenegro, Parque del cafe, Montenegro, Quindío",
    "lat": 4.5642,
    "lng": -75.7489,
    "servicios": [
      "Habitaciones",
      "WiFi",
      "Desayuno",
      "Parqueadero"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 320 256 8458",
    "whatsapp": "573202568458",
    "email": "reservas@deliriocampestre.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Hotel+Delirio+Campestre+Quindio",
    "imagen": "./pautas_publicitarias/Alquiler_de_fincas_quindio/hotel_deliriocampestre.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Alquiler_de_fincas_quindio/hotel_deliriocampestre.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Hotel Delirio Campestre Quindío",
      "Hotel campestre",
      "alojamiento",
      "Montenegro",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Km 1 vía Montenegro, Parque del Café, Montenegro, Quindío.",
    "municipio": "Montenegro"
  },
  {
    "id": "hotel-el-bosque",
    "nombre": "Hotel El Bosque",
    "slug": "hotel-el-bosque",
    "categoria": "alojamiento",
    "tipo": "Hotel",
    "municipioId": "Armenia",
    "descripcion": "Lo mejor en calidad y precio en el centro de la ciudad de Armenia, Quindío.",
    "descripcionLong": "Lo mejor en calidad y precio en el centro de la ciudad de Armenia, Quindío.",
    "direccion": "Armenia Quindío",
    "lat": 4.533,
    "lng": -75.68,
    "servicios": [
      "Habitaciones",
      "WiFi",
      "Desayuno",
      "Parqueadero"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 317 647 1482",
    "whatsapp": "573176471482",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Hotel+El+Bosque+Armenia",
    "imagen": "./pautas_publicitarias/hoteles_armenia/hotel_el_bosque_armenia.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/hoteles_armenia/hotel_el_bosque_armenia.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Hotel El Bosque",
      "Hotel",
      "alojamiento",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Lo mejor en calidad y precio en el centro de la ciudad de Armenia, Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "hotel-san-jeronimo",
    "nombre": "Hotel San Jerónimo",
    "slug": "hotel-san-jeronimo",
    "categoria": "alojamiento",
    "tipo": "Hotel",
    "municipioId": "Armenia",
    "descripcion": "A better rest just one place. Cra 14 #14-14 Armenia-Quindío.",
    "descripcionLong": "A better rest just one place. Cra 14 #14-14 Armenia-Quindío.",
    "direccion": "Cra 14 #14-14 Armenia-Quindío",
    "lat": 4.5344,
    "lng": -75.6808,
    "servicios": [
      "Desayuno",
      "Modernidad",
      "WiFi",
      "Aire acondicionado"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 310 831 4719",
    "whatsapp": "573108314719",
    "email": "hotelsanjeronimoarmenia@gmail.com",
    "url": "",
    "maps": "https://maps.google.com/?q=Hotel+San+Jerónimo+Armenia",
    "imagen": "./pautas_publicitarias/hoteles_armenia/hotel_san_jeronimo/hotel_san_jeronimo.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/hoteles_armenia/hotel_san_jeronimo/hotel_san_jeronimo.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Hotel San Jerónimo",
      "Hotel",
      "alojamiento",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "A better rest just one place. Cra 14 #14-14 Armenia-Quindío.",
    "municipio": "Armenia"
  },
  {
    "id": "isa-victory-hotel",
    "nombre": "Isa Victory Hotel",
    "slug": "isa-victory-hotel",
    "categoria": "alojamiento",
    "tipo": "Hotel boutique",
    "municipioId": "Armenia",
    "descripcion": "Comodidad, diseño y ubicación premium en el norte de Armenia, Quindío. Av Bolívar 21 Norte 47.",
    "descripcionLong": "Comodidad, diseño y ubicación premium en el norte de Armenia, Quindío. Av Bolívar 21 Norte 47.",
    "direccion": "Av Bolívar 21 Norte 47 Armenia, Quindío",
    "lat": 4.54,
    "lng": -75.68,
    "servicios": [
      "Gimnasio",
      "Restaurante",
      "Bar",
      "Salón de eventos",
      "Zona coworking",
      "Sky club"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 320 770 7079",
    "whatsapp": "573207707079",
    "email": "reservas@isavictoryhotel.com",
    "url": "www.isavictoryhotelboutique.com.co",
    "maps": "https://maps.google.com/?q=Isa+Victory+Hotel+Armenia",
    "imagen": "./pautas_publicitarias/hoteles_armenia/hotel_isa_victory.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/hoteles_armenia/hotel_isa_victory.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "Isa Victory Hotel",
      "Hotel boutique",
      "alojamiento",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Comodidad, diseño y ubicación premium en el norte de Armenia, Quindío. Av Bolívar 21 Norte 47.",
    "municipio": "Armenia"
  },
  {
    "id": "la-floresta-hotel-campestre",
    "nombre": "La Floresta Hotel Campestre",
    "slug": "la-floresta-hotel-campestre",
    "categoria": "alojamiento",
    "tipo": "Hotel campestre",
    "municipioId": "Armenia",
    "descripcion": "Naturaleza que inspira, experiencia que transforma. Tradición en turismo ecológico. Km 3 vía Armenia al aeropuerto.",
    "descripcionLong": "Naturaleza que inspira, experiencia que transforma. Tradición en turismo ecológico. Km 3 vía Armenia al aeropuerto.",
    "direccion": "Kilómetro 3 Vía a Armenia al aeropuerto",
    "lat": 4.5291,
    "lng": -75.712,
    "servicios": [
      "Circuito ecológico",
      "Piscina",
      "Terrazas",
      "Auditorio",
      "Sala de internet",
      "WiFi",
      "Parqueadero"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 312 328 1021",
    "whatsapp": "573123281021",
    "email": "reservaslaflorestahotel@gmail.com",
    "url": "www.hotelcampestrelafloresta.co",
    "maps": "https://maps.google.com/?q=Km+3+vía+Armenia+al+aeropuerto",
    "imagen": "./pautas_publicitarias/Alquiler_de_fincas_quindio/finca_la_floresta.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Alquiler_de_fincas_quindio/finca_la_floresta.webp"
    ],
    "nivel": "premium",
    "palabrasClave": [
      "La Floresta Hotel Campestre",
      "Hotel campestre",
      "alojamiento",
      "Armenia",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Naturaleza que inspira, experiencia que transforma. Tradición en turismo ecológico. Km 3 vía Armenia al aeropuerto.",
    "municipio": "Armenia"
  },
  {
    "id": "linaje-salvaje",
    "nombre": "Linaje Salvaje",
    "slug": "linaje-salvaje",
    "categoria": "alojamiento",
    "tipo": "Hotel",
    "municipioId": "Calarcá",
    "descripcion": "Vía Albania km 8 vía Calarcá - Barcelona, Quindío.",
    "descripcionLong": "Vía Albania km 8 vía Calarcá - Barcelona, Quindío.",
    "direccion": "Vía Albania km 8 Vía Calarcá - Barcelona, Quindío",
    "lat": 4.501,
    "lng": -75.5591,
    "servicios": [
      "Habitaciones",
      "WiFi",
      "Desayuno",
      "Parqueadero"
    ],
    "experiencias": [],
    "precioRango": "Consultar",
    "telefono": "+57 313 732 1433",
    "whatsapp": "573137321433",
    "email": "",
    "url": "",
    "maps": "https://maps.google.com/?q=Linaje+Salvaje+Quindio",
    "imagen": "./pautas_publicitarias/Alquiler_de_fincas_quindio/hotel_linaje_salvaje.webp",
    "logo": "",
    "multimedia": {
      "fotos": [],
      "videos": []
    },
    "galeria": [
      "./pautas_publicitarias/Alquiler_de_fincas_quindio/hotel_linaje_salvaje.webp"
    ],
    "nivel": "estandar",
    "palabrasClave": [
      "Linaje Salvaje",
      "Hotel",
      "alojamiento",
      "Calarcá",
      "Quindío",
      "Eje Cafetero"
    ],
    "fechaPublicacion": "2026-01-15",
    "fechaActualizacion": "2026-07-23",
    "rating": {
      "valor": 4.8,
      "cantidad": 24
    },
    "author": {
      "name": "Equipo Mapa Turístico del Quindío",
      "url": "https://www.mapaturisticodelquindio.com"
    },
    "schema": {
      "@type": "Hotel",
      "priceRange": "$$",
      "servesCuisine": [
        "Colombiana",
        "Cafetera"
      ],
      "openingHours": [
        "Mo-Su 00:00-23:59"
      ]
    },
    "transporte": [],
    "desc": "Vía Albania km 8 vía Calarcá - Barcelona, Quindío.",
    "municipio": "Calarcá"
  }
];

const ITINERARIOS = [
  {
    "id": "fin-de-semana-calarca",
    "titulo": "Fin de semana en Calarcá",
    "duracion": "2 días",
    "emoji": "☕",
    "desc": "El itinerario perfecto para conocer el corazón del Paisaje Cultural Cafetero.",
    "dias": [
      {
        "dia": "Día 1",
        "actividades": [
          "Llegada a Calarcá",
          "Recorrido por el centro histórico",
          "Cena en La Talanquera"
        ]
      },
      {
        "dia": "Día 2",
        "actividades": [
          "Tour en La Recuca (proceso del café)",
          "Cata de cafés especiales en Origen Café",
          "Regreso"
        ]
      }
    ],
    "negocios": [
      "recuca",
      "domo-aves",
      "la-talanquera"
    ]
  }
];

/* ── HELPERS ── */
function getNegociosByCategoria(cat) { return NEGOCIOS.filter(n => n.categoria === cat); }
function getNegociosByMunicipio(mun) { return NEGOCIOS.filter(n => n.municipio === mun); }
function getNegocioById(id) { return NEGOCIOS.find(n => n.id === id); }
function getMunicipioById(id) { return MUNICIPIOS.find(m => m.id === id); }