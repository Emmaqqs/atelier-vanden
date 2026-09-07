export interface WallFinish {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  buyerTitle: string;
  buyerDescription: string;
  buyerBenefit: string;
  cleaningEase: string;
  recommendedFor: string;
  colorTone: string;
  textureImage: string;
  macroImage: string;
  technicalSpecs: {
    composition: string;
    thickness: string;
    fireRating: string;
    acousticCoeff: string;
    supplier: string;
    colorCode: string;
  };
  hotspots: {
    id: string;
    x: number;
    y: number;
    title: string;
    buyerNote: string;
    techNote: string;
  }[];
}

export interface BeforeAfterSpace {
  id: string;
  title: string;
  roomType: string;
  location: string;
  scope: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  buyerHeading: string;
  techHeading: string;
  buyerSummary: string;
  techSummary: string;
  annotations: {
    id: string;
    x: number;
    y: number;
    beforeText: string;
    afterText: string;
    buyerBenefit: string;
    techSpec: string;
  }[];
}

export interface DecorObject {
  id: string;
  name: string;
  category: string;
  dimensions: string;
  imageUrl: string;
  defaultWidth: number;
  description: string;
}

export interface InteriorProject {
  id: string;
  title: string;
  subtitle: string;
  typology: string;
  location: string;
  area: string;
  duration: string;
  leadDesigner: string;
  images: string[];
  buyerStory: string;
  techOverview: string;
  colorPalette: { name: string; hex: string }[];
  materialsUsed: string[];
  keyFurniturePieces: { piece: string; material: string; dimension: string }[];
}

export interface DesignStep {
  stepNumber: string;
  title: string;
  timeframe: string;
  buyerHeading: string;
  buyerDescription: string;
  techHeading: string;
  techDescription: string;
  image: string;
  deliverables: string[];
}

export interface CraftProfile {
  title: string;
  trade: string;
  buyerRole: string;
  techRole: string;
  teamDivision: string;
  experience: string;
}

export const WALL_FINISHES: WallFinish[] = [
  {
    id: "microcemento",
    name: "Microcemento Mineral Continuo",
    subtitle: "Superficies fluidas de alta resistencia sin juntas",
    category: "Revestimiento Mineral",
    description: "Revestimiento polimérico mineral continuo de 3.2 mm sin boquillas ni ranuras.",
    buyerTitle: "Paredes impecables, fáciles de limpiar y con máxima amplitud visual",
    buyerDescription:
      "Al no tener boquillas ni divisiones, no acumula polvo ni suciedad. Con solo pasar un paño húmedo queda perfecto, proyectando una imagen ejecutiva moderna y luminosa en tu oficina o residencia.",
    buyerBenefit: "100% sellado: resistente al café, tintas, manchas y uso rudo corporativo.",
    cleaningEase: "Mantenimiento cero: paño suave y agua tibia",
    recommendedFor: "Salas de consejo, recepciones, muros de acento y áreas ejecutivas",
    colorTone: "#55524e",
    textureImage:
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=1200&auto=format&fit=crop",
    technicalSpecs: {
      composition: "Base cal aérea + cuarzo micronizado + barniz poliuretánico bicomponente",
      thickness: "3.2 mm en 4 manos cruzadas",
      fireRating: "Euroclase A1 Incombustible",
      acousticCoeff: "Reflectancia lumínica LRV = 42%",
      supplier: "Laboratorio de Superficies Vanden",
      colorCode: "NCS S 3502-Y (Ceniza Mineral)",
    },
    hotspots: [
      {
        id: "mc-1",
        x: 30,
        y: 35,
        title: "Superficie Continua Monolítica",
        buyerNote: "Cero acumulación de polvo; tu espacio conserva una apariencia pulcra por años.",
        techNote: "Sellado hidrofugante con siloxano coloidal. Absorción capilar < 0.02%.",
      },
      {
        id: "mc-2",
        x: 65,
        y: 55,
        title: "Esquinas sin Despostillados",
        buyerNote: "Resiste el tránsito diario de sillas y equipos sin cuartearse.",
        techNote: "Armado de vértice con cantonera oculta de fibra de carbono.",
      },
    ],
  },
  {
    id: "nogal",
    name: "Lambrín de Nogal Americano",
    subtitle: "Listonado acústico de madera noble con veta continua",
    category: "Ebanistería Fina",
    description: "Panelado acústico de nogal americano seleccionado con cámara fonoabsorbente oculta.",
    buyerTitle: "Calidez ejecutiva que elimina el eco en llamadas y reuniones",
    buyerDescription:
      "La madera noble aporta una presencia imponente y acogedora. Es idónea para salas de juntas, despachos privados y muros multimedia, porque absorbe el eco y garantiza privacidad total en conversaciones confidenciales.",
    buyerBenefit: "Acabado mate antideslumbrante: ideal para pantallas y videollamadas.",
    cleaningEase: "Mantenimiento sencillo: plumero o paño seco de microfibra",
    recommendedFor: "Salas de consejo, despachos de dirección, muros de TV y bibliotecas",
    colorTone: "#3b281b",
    textureImage:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=1200&auto=format&fit=crop",
    technicalSpecs: {
      composition: "Nogal negro americano seleccionado (Juglans nigra) estufado al 7%",
      thickness: "22 mm tablero macizo + 35 mm cámara fonoabsorbente",
      fireRating: "B-s1,d0 con barniz ignífugo",
      acousticCoeff: "Coeficiente de absorción acústica NRC = 0.88",
      supplier: "Taller Central de Ebanistería Vanden",
      colorCode: "Tinte orgánico nuez moscada / Cera vegetal carnauba",
    },
    hotspots: [
      {
        id: "ng-1",
        x: 32,
        y: 28,
        title: "Veta Continua Simétrica (Bookmatch)",
        buyerNote: "El dibujo de la madera fluye de manera uniforme en todo el muro sin cortes bruscos.",
        techNote: "Cotejo de veta en libro abierto (Bookmatch) con modulación radial a eje de 60 cm.",
      },
      {
        id: "ng-2",
        x: 60,
        y: 65,
        title: "Fijación Invisible sin Tornillos",
        buyerNote: "Ni un solo tornillo a la vista; acabado de ebanistería pura.",
        techNote: "Herraje de clip en cola de milano de aluminio extruido oculto.",
      },
    ],
  },
  {
    id: "cal",
    name: "Estuco a la Cal Apagada Tradicional",
    subtitle: "Muros transpirables de acabado pergamino satinado",
    category: "Revoque Mineral Natural",
    description: "Mortero de cal grasa envejecida con polvo de mármol planchado a mano.",
    buyerTitle: "Paredes que purifican el ambiente y regulan la humedad",
    buyerDescription:
      "Técnica europea ecológica libre de químicos sintéticos. Mantiene el aire fresco y libre de olores de forma natural. Al tacto tiene un acabado suave como piel de durazno que difumina la luz con elegancia.",
    buyerBenefit: "Antialérgico y bactericida natural por su pH mineral alcalino.",
    cleaningEase: "Antiestático natural: repele el polvo por naturaleza",
    recommendedFor: "Salas de firmas, recepciones boutique, suites privadas y comedores",
    colorTone: "#d8d3c5",
    textureImage:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
    technicalSpecs: {
      composition: "Cal grasa apagada 180 días + carbonato cálcico fino",
      thickness: "4.0 mm en 3 capas progresivas bruñidas",
      fireRating: "Euroclase A1 Incombustible",
      acousticCoeff: "Permeabilidad al vapor de agua µ = 10",
      supplier: "Laboratorio Mineral Vanden",
      colorCode: "Blanco pergamino travertino",
    },
    hotspots: [
      {
        id: "cl-1",
        x: 35,
        y: 45,
        title: "Regulación Natural de Temperatura",
        buyerNote: "El espacio se mantiene fresco y agradable durante largas jornadas de trabajo.",
        techNote: "Estructura microporosa abierta para transpirabilidad mineral pasiva.",
      },
      {
        id: "cl-2",
        x: 65,
        y: 40,
        title: "Bruñido a Mano al Jabón",
        buyerNote: "Luz suave sin reflejos molestos en pantallas y proyectores.",
        techNote: "Saponificación con jabón potásico y bruñido a fuego con cera natural.",
      },
    ],
  },
  {
    id: "concreto",
    name: "Concreto Arquitectónico Pulido",
    subtitle: "Paneles murales sobrios de estética ejecutiva contemporánea",
    category: "Revestimiento Contemporáneo",
    description: "Paneles murales aligerados con textura de hormigón arquitectónico apomazado.",
    buyerTitle: "Fondo contemporáneo sobrio que realza el mobiliario de autor",
    buyerDescription:
      "Crea un fondo neutro y de gran presencia institucional. Es idóneo para sedes corporativas y oficinas modernas, haciendo que los escritorios de nogal y el arte contemporáneo destaquen con autoridad.",
    buyerBenefit: "Material de extrema solidez: no se desgasta ni requiere retoques constantes.",
    cleaningEase: "Paño seco o ligeramente humedecido",
    recommendedFor: "Lobbies corporativos, pasillos principales y despachos modernos",
    colorTone: "#5a5b5d",
    textureImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop",
    technicalSpecs: {
      composition: "Mortero cementicio aligerado sobre panel de soporte acústico",
      thickness: "14 mm espesor total montado",
      fireRating: "A1 Incombustible",
      acousticCoeff: "Densidad seca 1,200 kg/m³",
      supplier: "División de Paneles Vanden",
      colorCode: "Gris basalto mineral neutro",
    },
    hotspots: [
      {
        id: "cc-1",
        x: 40,
        y: 40,
        title: "Perforación Decorativa Enrasada",
        buyerNote: "Toque icónico de arquitectura moderna de museos y sedes financieras.",
        techNote: "Moño decorativo modulado a retícula con tapón de enrase perfecto.",
      },
    ],
  },
];

export const BEFORE_AFTER_SPACES: BeforeAfterSpace[] = [
  {
    id: "oficina-reforma",
    title: "Sala de Consejo & Dirección",
    roomType: "Sede Corporativa / Sala de Juntas",
    location: "Paseo de la Reforma, CDMX",
    scope: "Diseño Integral, Mesa de Consejo & Lambrín Acústico",
    duration: "10 semanas",
    beforeImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    beforeLabel: "[ANTES: PISO DE OFICINA VACÍO & FRÍO]",
    afterLabel: "[DESPUÉS: SALA DE CONSEJO VANDEN]",
    buyerHeading: "De un piso de oficina frío y ruidoso a una sala de consejo que proyecta prestigio",
    techHeading: "Acondicionamiento acústico integral NRC 0.88 y ebanistería fija en nogal americano",
    buyerSummary:
      "Paredes vacías con eco molesto y cables improvisados transformados en una sala de consejo con lambrín acústico de nogal, mesa monolítica en cuarcita para 14 personas y luz cálida 2700K antifatiga.",
    techSummary:
      "Envolvente fonoabsorbente con subestructura desoldada, canalizaciones ocultas para videoconferencia 4K y control domótico de escenas lumínicas.",
    annotations: [
      {
        id: "ann-corp-1",
        x: 25,
        y: 40,
        beforeText: "Pared plana con eco y reverberación",
        afterText: "Lambrín continuo de nogal con aislamiento acústico",
        buyerBenefit: "Absorbe el eco: llamadas nítidas y confidencialidad en reuniones.",
        techSpec: "Tablero acústico ranurado de nogal con lana mineral fonoabsorbente NRC 0.88.",
      },
      {
        id: "ann-corp-2",
        x: 75,
        y: 45,
        beforeText: "Focos fríos de plafón que cansan la vista",
        afterText: "Iluminación cálida indirecta y luminaria lineal de autor",
        buyerBenefit: "Luz descansada para trabajar horas frente a pantallas sin fatiga visual.",
        techSpec: "Luminaria LED lineal 2700K CRI>98 con difusor microprismático UGR<16.",
      },
      {
        id: "ann-corp-3",
        x: 50,
        y: 80,
        beforeText: "Piso desnudo con cables a la vista",
        afterText: "Mesa monolítica con conexiones 100% ocultas",
        buyerBenefit: "Mesa limpia: laptop y pantallas se conectan discretamente por debajo.",
        techSpec: "Cubierta en cuarcita Taj Mahal con pasacables mecanizados y tótem de conectividad retráctil.",
      },
    ],
  },
  {
    id: "despacho-lomas",
    title: "Despacho Privado & Sala de Socios",
    roomType: "Oficinas Boutique / Despacho",
    location: "Lomas de Chapultepec, CDMX",
    scope: "Ebanistería a Medida, Librero al Techo & Piel",
    duration: "8 semanas",
    beforeImage:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
    beforeLabel: "[ANTES: ESPACIO DESOLADO SIN IDENTIDAD]",
    afterLabel: "[DESPUÉS: DESPACHO DE SOCIO VANDEN]",
    buyerHeading: "Un despacho privado con carácter que inspira confianza en tus clientes",
    techHeading: "Interiorismo ejecutivo con carpintería fija al milímetro y mamparas de vidrio acústico",
    buyerSummary:
      "Habitación vacía convertida en un despacho de dirección con librero empotrado en nogal, escritorio escultórico suspendido y sillones de piel para firmas de contratos y acuerdos privados.",
    techSummary:
      "Mobiliario fijo autoportante con ensambles invisibles en cola de milano, cancelería con doble vidrio laminado acústico 6+6 y cerrojos magnéticos.",
    annotations: [
      {
        id: "ann-des-1",
        x: 35,
        y: 42,
        beforeText: "Pared desnuda sin almacenamiento",
        afterText: "Librero continuo de ebanistería con luz rasante",
        buyerBenefit: "Todo en orden: archivo confidencial oculto y libros a la vista con luz dorada.",
        techSpec: "Librero estructural en madera noble con puertas push ocultas y estantes de 32 mm con alma de acero.",
      },
      {
        id: "ann-des-2",
        x: 65,
        y: 65,
        beforeText: "Escritorio genérico estrecho",
        afterText: "Escritorio de dirección en nogal macizo y cuero",
        buyerBenefit: "Superficie amplia y distinguida donde trabajar cómodamente.",
        techSpec: "Cubierta con tapete embutido en piel curtida vegetal y cajones con extracción total amortiguada.",
      },
    ],
  },
  {
    id: "penthouse-polanco-living",
    title: "Penthouse & Estancia Social",
    roomType: "Penthouse Residencial / Lounge",
    location: "Polanco, CDMX",
    scope: "Remodelación Integral, Lambrín & Mobiliario a Medida",
    duration: "12 semanas",
    beforeImage:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    beforeLabel: "[ANTES: DEPARTAMENTO VACÍO & FRÍO]",
    afterLabel: "[DESPUÉS: ESTANCIA CÁLIDA VANDEN]",
    buyerHeading: "Un refugio residencial cálido donde desconectar con absoluta calma",
    techHeading: "Arquitectura interior residencial con fosa perimetral de iluminación y sofás curvos de lino",
    buyerSummary:
      "Paredes blancas desnudas y piso frío transformados en una estancia con revestimiento de nogal continuo, chimenea integrada y sofá curvo de lino marfil confeccionado en taller.",
    techSummary:
      "Plafón suspendido con fosa perimetral para tira LED 2700K regulable, pavimentos continuos sin juntas y tapicería antimanchas de alta resiliencia.",
    annotations: [
      {
        id: "ann-res-1",
        x: 40,
        y: 45,
        beforeText: "Muro plano con cables",
        afterText: "Lambrín continuo con chimenea integrada",
        buyerBenefit: "Calidez táctil incomparable y pantalla de televisión sin cables a la vista.",
        techSpec: "Panelado de madera noble con cámara de ventilación oculta y quemador de bioetanol enrasado.",
      },
      {
        id: "ann-res-2",
        x: 75,
        y: 55,
        beforeText: "Piso desnudo y frío",
        afterText: "Sofá curvo en lino y tapete de lana virgen",
        buyerBenefit: "Comodidad total para recibir visitas o relajarse en familia.",
        techSpec: "Estructura de madera estufada con espumas de densidad 35 kg/m³ y plumón de oca.",
      },
    ],
  },
];

export const DECOR_OBJECTS: DecorObject[] = [
  {
    id: "obj-desk",
    name: "Escritorio Ejecutivo en Nogal",
    category: "Oficinas",
    dimensions: "220 x 95 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 190,
    description: "Escritorio monolítico de dirección con pasacables oculto y detalles en latón.",
  },
  {
    id: "obj-office-chair",
    name: "Silla de Dirección en Piel & Nogal",
    category: "Oficinas",
    dimensions: "68 x 68 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1580481077198-c847ad43617f?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 140,
    description: "Silla ergonómica de autor tapizada en piel anilina con base giratoria silenciosa.",
  },
  {
    id: "obj-conf-table",
    name: "Mesa de Juntas en Cuarcita",
    category: "Oficinas",
    dimensions: "340 x 120 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 210,
    description: "Mesa monolítica de reunión con cubierta de piedra natural y estructura fonoabsorbente.",
  },
  {
    id: "obj-acoustic-screen",
    name: "Mampara Acústica en Lino",
    category: "Acústica",
    dimensions: "160 x 120 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 160,
    description: "Panel divisor acústico fonoabsorbente que silencia conversaciones y eco.",
  },
  {
    id: "obj-linear-light",
    name: "Luminaria Lineal Suspendida",
    category: "Iluminación",
    dimensions: "180 cm de largo",
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 170,
    description: "Lámpara de suspensión en latón cepillado con luz LED cálida antideslumbrante 2700K.",
  },
  {
    id: "obj-armchair",
    name: "Sillón Lounge en Lino Marfil",
    category: "Mobiliario",
    dimensions: "85 x 85 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 160,
    description: "Sillón curvo tapizado en lino belga con estructura de madera noble para sala de espera o lounge.",
  },
  {
    id: "obj-shelf",
    name: "Librero Flotante de Nogal",
    category: "Ebanistería",
    dimensions: "180 x 25 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 190,
    description: "Repisa de madera maciza para colocar reconocimientos, arte o libros de consulta.",
  },
  {
    id: "obj-plant",
    name: "Ficus en Maceta Cerámica",
    category: "Vegetación",
    dimensions: "90 cm de altura",
    imageUrl:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 130,
    description: "Vegetación de interior en vasija artesanal de barro negro esmaltado.",
  },
];

export const PRESET_ROOMS = [
  {
    id: "office-empty",
    name: "Oficina Ejecutiva / Espacio Vacío",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "boardroom-empty",
    name: "Sala de Juntas con Gran Ventanal",
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "lounge-empty",
    name: "Estancia / Área Social Amplia",
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop",
  },
];

// INTERIOR DESIGN PORTFOLIO WITH MULTI-IMAGE CAROUSELS & CORPORATE + RESIDENTIAL SPACES
export const INTERIOR_PROJECTS: InteriorProject[] = [
  {
    id: "sede-corporativa-reforma",
    title: "Sede Corporativa Reforma",
    subtitle: "Oficinas de dirección, salas de consejo en nogal y acústica fonoabsorbente",
    typology: "Oficinas Corporativas",
    location: "Paseo de la Reforma, CDMX",
    area: "850 m²",
    duration: "14 semanas",
    leadDesigner: "Mateo Vanden • Director de Proyecto",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1600&auto=format&fit=crop",
    ],
    buyerStory:
      "El cliente requería una sede directiva que proyectara máxima autoridad y sofisticación sin sentirse fría. Diseñamos toda la envolvente en lambrín acústico de nogal americano, mesas de consejo monolíticas en cuarcita y salas privadas que garantizan total confidencialidad en llamadas y negociaciones de alto nivel.",
    techOverview:
      "Proyecto ejecutivo de arquitectura interior corporativa. Aislamiento fónico STC 54 en mamparas dobles, escenas lumínicas regulables a 2700K mediante protocolo DALI y modulación de carpintería fija a eje de 60 cm.",
    colorPalette: [
      { name: "Nogal Americano", hex: "#3b281b" },
      { name: "Cuarcita Taj Mahal", hex: "#dfcaa8" },
      { name: "Lino Acústico", hex: "#e8e4dc" },
      { name: "Latón Envejecido", hex: "#9d7e53" },
    ],
    materialsUsed: [
      "Madera de nogal negro americano estufada",
      "Cuarcita natural Taj Mahal apomazada",
      "Textiles acústicos fonoabsorbentes en lino belga",
      "Herrajes ocultos y cerrojos magnéticos silenciosos",
    ],
    keyFurniturePieces: [
      { piece: "Mesa de Consejo Monolítica", material: "Cuarcita Taj Mahal + Nogal", dimension: "5.40 x 1.40 m" },
      { piece: "Librero Integral de Dirección", material: "Nogal macizo con iluminación rasante", dimension: "6.20 m lineal" },
      { piece: "Sillas Ejecutivas de Socios", material: "Piel anilina coñac + latón cepillado", dimension: "14 unidades" },
    ],
  },
  {
    id: "despacho-juridico-lomas",
    title: "Despacho Jurídico & Family Office",
    subtitle: "Biblioteca de socios, despachos de autor y área de firmas privada",
    typology: "Despacho Boutique",
    location: "Lomas de Chapultepec, CDMX",
    area: "520 m²",
    duration: "12 semanas",
    leadDesigner: "Elena Rostand • Interiorista Senior",
    images: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    ],
    buyerStory:
      "Diseñado para una firma de socios que busca transmitir solidez, discreción y calidez a sus clientes. Desarrollamos bibliotecas empotradas de nogal de piso a techo con iluminación oculta, canceles de vidrio acanalado y un lounge privado para firmas de escrituras y contratos.",
    techOverview:
      "Acondicionamiento fónico de despachos de socios con paneles ranurados fonoabsorbentes NRC 0.85, clima silencioso por conductos lineales de baja velocidad y domótica KNX.",
    colorPalette: [
      { name: "Roble Ahumado", hex: "#4a3c31" },
      { name: "Cuero Coñac", hex: "#7a482b" },
      { name: "Mármol Travertino", hex: "#e8e4dc" },
      { name: "Bronce Satinado", hex: "#8c6d48" },
    ],
    materialsUsed: [
      "Roble ahumado y nogal al hilo",
      "Mármol travertino fiorito apomazado",
      "Vidrio acanalado fluted para privacidad visual",
      "Tapetes de lana virgen de pelo corto",
    ],
    keyFurniturePieces: [
      { piece: "Escritorio Escultórico de Socio", material: "Nogal macizo + piel vegetal", dimension: "2.60 x 1.05 m" },
      { piece: "Biblioteca de Consulta al Techo", material: "Madera noble con luz LED continua", dimension: "7.80 m muro" },
      { piece: "Bar Ejecutivo Oculto", material: "Frentes escamoteables en roble", dimension: "1.80 x 0.60 m" },
    ],
  },
  {
    id: "penthouse-polanco",
    title: "Penthouse & Atelier Polanco",
    subtitle: "Interiorismo residencial sereno, ebanistería en nogal y lino marfil",
    typology: "Penthouse Residencial",
    location: "Campos Elíseos, Polanco, CDMX",
    area: "420 m²",
    duration: "14 semanas",
    leadDesigner: "Mateo Vanden • Director Creativo",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop",
    ],
    buyerStory:
      "Los propietarios querían un refugio donde desconectar del ritmo de la ciudad. Diseñamos toda la carpintería en madera de nogal continuo, eliminamos los zoclos para una sensación limpia y creamos un sofá curvo a medida que abraza la chimenea.",
    techOverview:
      "Proyecto ejecutivo de interiorismo con modulación continua a eje de 60 cm. Fosas perimetrales con iluminación LED DALI regulable y puertas pivotantes con bisagras ocultas FritsJurgens.",
    colorPalette: [
      { name: "Nogal Americano", hex: "#3b281b" },
      { name: "Lino Marfil", hex: "#f4f3ef" },
      { name: "Ceniza Mineral", hex: "#4b4946" },
      { name: "Latón Envejecido", hex: "#9d7e53" },
    ],
    materialsUsed: [
      "Madera de nogal negro americano seleccionada",
      "Microcemento mineral continuo en piso y muros",
      "Tapicería en lino belga antimanchas",
      "Lámparas de autor en latón patinado al ácido",
    ],
    keyFurniturePieces: [
      { piece: "Sofá Modular Curvo Vanden", material: "Lino belga marfil + espuma de plumón", dimension: "3.80 m largo" },
      { piece: "Mesa de Centro Monolítica", material: "Travertino romano apomazado", dimension: "1.40 x 0.90 m" },
      { piece: "Librero Flotante Integrado", material: "Nogal macizo con iluminación LED", dimension: "4.80 m muro" },
    ],
  },
  {
    id: "sede-financiera-bosques",
    title: "Sede Financiera Bosques",
    subtitle: "Sala de firmas, área ejecutiva de trading y sala de conferencias",
    typology: "Oficinas Corporativas",
    location: "Bosques de las Lomas, CDMX",
    area: "680 m²",
    duration: "16 semanas",
    leadDesigner: "Mateo Vanden & Sofía Carrillo",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    ],
    buyerStory:
      "Transformación de una planta corporativa en un entorno donde los clientes corporativos perciben serenidad y discreción. Diseñamos muros con estuco a la cal que purifican el aire, una mesa de juntas para 18 directores con tecnología integrada y cabinas individuales para llamadas confidenciales.",
    techOverview:
      "Integración de pantallas retráctiles motorizadas en cubierta de mesa, fonoabsorción certificada clase A y cableado estructurado Cat 6A oculto en piso técnico de madera de ingeniería.",
    colorPalette: [
      { name: "Piedra Caliza", hex: "#e8e4dc" },
      { name: "Nogal Negro", hex: "#3b281b" },
      { name: "Gris Basalto", hex: "#5a5b5d" },
      { name: "Latón Cepillado", hex: "#c5a880" },
    ],
    materialsUsed: [
      "Piedra caliza natural apomazada",
      "Madera de nogal negro estufada",
      "Revestimiento acústico fonoabsorbente",
      "Cancel cancelería de aluminio anodizado mate",
    ],
    keyFurniturePieces: [
      { piece: "Mesa de Juntas para 18 Personas", material: "Nogal macizo + Piedra Caliza", dimension: "6.20 x 1.50 m" },
      { piece: "Cabinas Acústicas Individuales", material: "Lino fonoabsorbente + vidrio 6+6", dimension: "3 unidades" },
      { piece: "Muro de Recepción Escultórico", material: "Estuco a la cal bruñido a mano", dimension: "5.50 m muro" },
    ],
  },
];

// THE 5-STEP INTERIOR DESIGN & STAGING PROCESS (FOR OFFICES & RESIDENCES)
export const DESIGN_STEPS: DesignStep[] = [
  {
    stepNumber: "01",
    title: "Entrevista & Concepto 3D",
    timeframe: "Semanas 1 - 2",
    buyerHeading: "Nos conocemos y diseñamos el concepto de tu espacio",
    buyerDescription:
      "Visitamos tu oficina o departamento, tomamos medidas tridimensionales y definimos la distribución ideal de tus estaciones de trabajo, salas de juntas o estancias privadas. Te presentamos un modelo 3D hiperrealista para que veas el resultado exacto antes de comenzar.",
    techHeading: "Levantamiento láser 3D, zonificación y propuesta conceptual",
    techDescription:
      "Levantamiento tridimensional milimétrico, planos de distribución de mobiliario y luminotecnia con escenas circadianas.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop",
    deliverables: [
      "Renders 3D fotorrealistas de cada estancia",
      "Plano de distribución de muebles y circulaciones",
      "Presupuesto cerrado sin costos imprevistos",
    ],
  },
  {
    stepNumber: "02",
    title: "Muestras Físicas en tus Manos",
    timeframe: "Semana 3",
    buyerHeading: "Tocas las maderas, telas y piedras en persona",
    buyerDescription:
      "No escogemos nada de catálogo por internet. Llevamos a tu espacio o a nuestra sala de muestras piezas reales de madera de nogal con su veta viva, telas de lino de alto rendimiento, pieles y muestras de microcemento aplicado para que sientas la textura con tus propias manos.",
    techHeading: "Curaduría sensorial y aprobación de fichas técnicas",
    techDescription:
      "Cotejo de tintes al aceite vegetal, selección de partidas textiles y aprobación de prototipos de ensambles a inglete.",
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
    deliverables: [
      "Muestrario físico de maderas, piedras y telas",
      "Selección definitiva de acabados de pared",
      "Firma de catálogo de compras y tiempos de entrega",
    ],
  },
  {
    stepNumber: "03",
    title: "Fabricación a Medida en Taller Propio",
    timeframe: "Semanas 4 - 8",
    buyerHeading: "Fabricamos tus muebles a medida en nuestro taller",
    buyerDescription:
      "Mientras tú sigues con tus actividades diarias sin ruidos ni interrupciones en tu espacio, en nuestro taller propio de ebanistería fabricamos tus mesas de consejo, libreros, lambrines y escritorios a la medida exacta. Cero polvo durante esta etapa.",
    techHeading: "Mecanizado CNC, curvado de maderas y confección en taller",
    techDescription:
      "Fabricación de mobiliario fijo en maderas estufadas (<8% humedad) y tapicería con espumas de alta densidad y pieles seleccionadas.",
    image:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1200&auto=format&fit=crop",
    deliverables: [
      "Fotografías de avance de tus muebles en el taller",
      "Pruebas de ajuste en seco previo a salida",
      "Preparación de embalajes acolchados de protección",
    ],
  },
  {
    stepNumber: "04",
    title: "Montaje Limpio & Iluminación",
    timeframe: "Semanas 9 - 11",
    buyerHeading: "Llegamos con todo listo: instalación rápida y sin polvo",
    buyerDescription:
      "Como todo viene fabricado y medido desde el taller, la instalación in-situ es veloz y ordenada. Aplicamos los acabados murales, conectamos la iluminación indirecta antideslumbrante y montamos los muebles con guantes y protección total de tus pisos.",
    techHeading: "Montaje en seco in-situ y puesta a punto eléctrica",
    techDescription:
      "Fijación de panelados con clips ocultos, regulación de bisagras hidráulicas y conexión de luminarias cálidas a 2700K.",
    image:
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=1200&auto=format&fit=crop",
    deliverables: [
      "Instalación de lambrines y mobiliario empotrado",
      "Paredes terminadas en microcemento o estuco",
      "Luces indirectas regulables funcionando al 100%",
    ],
  },
  {
    stepNumber: "05",
    title: "Estilismo Final & Entrega Llave en Mano",
    timeframe: "Semana 12",
    buyerHeading: "Tu espacio limpio, equipado y listo para operar o disfrutar",
    buyerDescription:
      "Colocamos las sillas de dirección o sofás, tapetes, cortinas, cuadros de arte y plantas. Realizamos una limpieza profunda y te entregamos tu oficina o departamento listo para recibir a tus clientes o a tu familia desde el primer minuto.",
    techHeading: "Auditoría de 120 puntos de calidad y entrega formal",
    techDescription:
      "Calibración de luxes con luxómetro digital, vaporizado de textiles y entrega de póliza de garantía por 5 años.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    deliverables: [
      "Espacio 100% amueblado, limpio y decorado",
      "Manual de mantenimiento de maderas y telas",
      "Garantía firmada por escrito",
    ],
  },
];

export const CRAFTS_MATRIX: CraftProfile[] = [
  {
    title: "Ebanista Proyectista de Taller",
    trade: "Carpintería arquitectónica y mobiliario ejecutivo a medida",
    buyerRole: "Fabrica tus mesas de consejo, libreros y lambrines a la medida exacta sin tornillos visibles.",
    techRole: "Mecanizado de ingletes 45°, encastres en cola de milano y aplicación de ceras vegetales mate.",
    teamDivision: "Taller Central de Ebanistería Vanden",
    experience: "Más de 18 años de oficio",
  },
  {
    title: "Especialista en Revestimientos Minerales",
    trade: "Microcemento continuo y estucos a la cal",
    buyerRole: "Aplica las paredes suaves sin divisiones que hacen que tu oficina o departamento se vea amplio y limpio.",
    techRole: "Tendido manual en 4 manos cruzadas de 0.8 mm y sellado con poliuretano bicomponente.",
    teamDivision: "Equipo de Superficies Minerales Vanden",
    experience: "Más de 15 años de oficio",
  },
  {
    title: "Especialista en Luminotecnia & Escenas Lumínicas",
    trade: "Iluminación cálida y confort visual antifatiga",
    buyerRole: "Asegura que tu espacio tenga una luz relajante sin focos molestos ni reflejos en pantallas.",
    techRole: "Cálculo de niveles de lux, índice de reproducción cromática (CRI>98) y temperatura 2700K.",
    teamDivision: "División Luminotécnica Vanden",
    experience: "Especialista certificado DALI",
  },
  {
    title: "Master en Tapicería Ejecutiva & Confección",
    trade: "Sillería de dirección, salas lounge y cortinas de lino",
    buyerRole: "Confecciona sofás y sillas increíblemente cómodas para largas reuniones y jornadas ejecutivas.",
    techRole: "Estructuras de pino estufado, espumas de 35 kg/m³ con plumón de oca y costura al hilo.",
    teamDivision: "Taller Textil y Tapicería Vanden",
    experience: "Más de 20 años de experiencia",
  },
];

export const STUDIO_METRICS = {
  sqmDelivered: "14,200 m²",
  sqmLabel: "Oficinas y residencias de alta gama transformadas",
  supervisionHours: "100%",
  supervisionLabel: "Diseño, fabricación propia y montaje llave en mano",
  onTimeRate: "99.1%",
  onTimeLabel: "Proyectos entregados en tiempo pactado",
  warrantyYears: "5 años",
  warrantyLabel: "Garantía total en ebanistería y acabados",
};

export const FAQ_ITEMS = [
  {
    q: "¿Qué incluye el servicio de interiorismo integral llave en mano de Atelier Vanden?",
    a: "Nos encargamos de absolutamente todo: desde el concepto de diseño y planos 3D, hasta la fabricación de mesas de consejo, escritorios o muebles residenciales en nuestro taller de ebanistería, aplicación de acabados en muros, plafones con luz indirecta, cortinas, selección de tapetes, luminarias de autor y colocación final de cuadros.",
  },
  {
    q: "¿Tengo que lidiar con albañiles, carpinteros o compras de materiales?",
    a: "No, para nada. Tienes un solo Director de Proyecto asignado que coordina a nuestro propio equipo de ebanistas, instaladores y proveedores. Tú no recibes llamadas de obra ni compras nada por tu cuenta; nosotros te entregamos tu oficina o departamento limpio y listo para operar o habitar.",
  },
  {
    q: "¿Cómo garantizan que los muebles y acabados se verán como en el diseño?",
    a: "Antes de fabricar, te presentamos muestras reales en físico: madera de nogal con su veta viva, muestras de microcemento aplicado y telas o pieles para que las toques y sientas la textura. Además, nuestros muebles se fabrican en nuestro propio taller, por lo que controlamos cada milímetro.",
  },
  {
    q: "¿Diseñan tanto oficinas corporativas como residencias particulares?",
    a: "Sí. Nuestra principal especialidad son sedes corporativas, salas de consejo y despachos de dirección donde se requiere máxima discreción, confort acústico e impacto de marca. Asimismo, aplicamos los mismos estándares de alta ebanistería en penthouses y residencias de lujo.",
  },
  {
    q: "¿Cuánto tiempo suele tomar la transformación de un espacio?",
    a: "Un proyecto corporativo o residencial completo suele requerir de 8 a 14 semanas en total: 3 semanas de diseño y selección de materiales, y de 5 a 9 semanas de fabricación en taller y montaje limpio en el inmueble.",
  },
];
