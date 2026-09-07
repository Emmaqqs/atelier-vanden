export interface WallFinish {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  humanBenefit: {
    tagline: string;
    whyItMatters: string;
    maintenance: string;
    comfortScore: string;
  };
  colorTone: string;
  ambientHex: string;
  shadowHex: string;
  textureImage: string;
  macroImage: string;
  specs: {
    origin: string;
    supplier: string;
    thickness: string;
    density: string;
    curingTime: string;
    crewYield: string;
    crewComposition: string;
    tolerance: string;
    fireRating: string;
    colorCode: string;
    finishType: string;
  };
  hotspots: {
    id: string;
    x: number;
    y: number;
    title: string;
    detail: string;
    metric: string;
    humanValue: string;
  }[];
  explodedLayers: {
    name: string;
    depth: string;
    description: string;
    material: string;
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
  beforeTitleText: string;
  afterTitleText: string;
  summaryBefore: string;
  summaryAfter: string;
  humanDifference: string;
  annotations: {
    id: string;
    x: number;
    y: number;
    beforeTitle: string;
    beforeDesc: string;
    afterTitle: string;
    afterDesc: string;
    humanBenefit: string;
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

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Residencial" | "Comercial" | "Restauración" | "Llave en Mano";
  location: string;
  year: string;
  area: string;
  duration: string;
  leadArchitect: string;
  image: string;
  blueprintImage: string;
  description: string;
  keyMaterials: string[];
  cadDetails: {
    scale: string;
    structuralSystem: string;
    datumElevation: string;
    orientation: string;
    planElements: {
      code: string;
      label: string;
      dimension: string;
    }[];
  };
}

export interface SiteLogEntry {
  day: string;
  title: string;
  phase: string;
  subtitle: string;
  description: string;
  humanSummary: string;
  crafts: string[];
  metrics: {
    crewCount: number;
    inspectionPassRate: string;
    toleranceChecked: string;
  };
  checklist: string[];
  image: string;
}

export interface CraftProfile {
  title: string;
  trade: string;
  leadTime: string;
  guild: string;
  responsibilities: string;
  humanRole: string;
  precisionTool: string;
  activeCount: number;
}

export interface JointDetail {
  id: string;
  title: string;
  code: string;
  subtitle: string;
  description: string;
  humanBenefit: string;
  image: string;
  tolerance: string;
  principle: string;
  specs: string[];
}

export const WALL_FINISHES: WallFinish[] = [
  {
    id: "microcemento",
    name: "Microcemento Mineral Continuo",
    subtitle: "Paredes y pisos fluidos sin ranuras de azulejo",
    category: "Revestimiento Mineral",
    description:
      "Polímero mineral base cal aérea y cuarzo micronizado aplicado manualmente en cuatro manos cruzadas de 0.8 mm. Sellado con barniz poliuretánico bicomponente mate de poro cerrado con nula absorción capilar.",
    humanBenefit: {
      tagline: "Limpieza sin esfuerzo y sensación de amplitud infinita",
      whyItMatters: "Al no tener ranuras ni boquillas como los azulejos convencionales, la suciedad no se acumula jamás y el espacio se siente el doble de amplio, limpio y luminoso.",
      maintenance: "Se limpia con un trapo húmedo y agua tibia. Es 100% impermeable a manchas de café, grasa o vino.",
      comfortScore: "Tacto sedoso y tibio; ideal para caminar descalzo en casa",
    },
    colorTone: "#4b4946",
    ambientHex: "#7a7771",
    shadowHex: "#222120",
    textureImage:
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=1200&auto=format&fit=crop",
    specs: {
      origin: "Verona, Italia / Formulación CDMX",
      supplier: "Calicanto Mineral Surfaces Lab",
      thickness: "3.2 mm espesor total estratificado",
      density: "1,880 kg/m³ en masa seca",
      curingTime: "72 h curado húmedo + 14 d polimerización química",
      crewYield: "12 m² por jornada de 8h (cuadrilla de 2 oficiales)",
      crewComposition: "1 Maestro Estucador + 1 Oficial Pulidor",
      tolerance: "± 0.5 mm en regla de 2.00 m (Norma DIN 18202)",
      fireRating: "Euroclase A1-s1,d0 (Incombustible)",
      colorCode: "NCS S 3502-Y (Ceniza Nórdica)",
      finishType: "Apomazado sedoso táctil al agua",
    },
    hotspots: [
      {
        id: "h-mc-1",
        x: 28,
        y: 35,
        title: "Superficie Continua Sellada",
        detail: "Impregnación hidrofugante con siloxano coloidal que repele aceites sin alterar la transpirabilidad del muro.",
        metric: "Absorción < 0.02%",
        humanValue: "Cero manchas de grasa o líquidos; la pared luce siempre impecable.",
      },
      {
        id: "h-mc-2",
        x: 68,
        y: 52,
        title: "Esquinas Reforzadas",
        detail: "Vértice armado con cantonera oculta de fibra de carbono para evitar desportillamientos por impacto accidental.",
        metric: "Tolerancia ±0.2 mm",
        humanValue: "Las esquinas resisten roces de muebles o aspiradoras sin descarapelarse.",
      },
      {
        id: "h-mc-3",
        x: 44,
        y: 78,
        title: "Regata de Despegue Visual",
        detail: "Junta de sombra de 15 mm que permite el despegue visual del plano vertical.",
        metric: "Junta 15 mm",
        humanValue: "El muro parece flotar elegantemente sobre el piso sin el clásico zoclo de plástico.",
      },
    ],
    explodedLayers: [
      {
        name: "Acabado Microcemento Sellado",
        depth: "3.2 mm",
        material: "Cuarzo micronizado + barniz mate bicomponente al agua",
        description: "Estrato final alisado a llana de acero inoxidable y pulido al diamante.",
      },
      {
        name: "Malla de Refuerzo Antifisuras",
        depth: "1.0 mm",
        material: "Fibra de vidrio alcalino-resistente 160 g/m²",
        description: "Absorbe tensiones térmicas y micropandeos del muro.",
      },
      {
        name: "Base Niveladora",
        depth: "4.0 mm",
        material: "Mortero polimérico de alta adherencia",
        description: "Garantiza una pared perfectamente plana.",
      },
      {
        name: "Muro Existente Tratado",
        depth: "150 mm",
        material: "Tablaroca o aplanado saneado",
        description: "Muro base sellado con imprimación de agarre.",
      },
    ],
  },
  {
    id: "nogal",
    name: "Lambrín de Nogal Americano",
    subtitle: "Fresado milimétrico con veta continua aserrada",
    category: "Ebanistería Fina",
    description:
      "Panelado acústico de nogal americano (Juglans nigra) seleccionado en troncos consecutivos para continuidad de veta. Listonado de 22 mm con calle perimetral de 8 mm y cámara de aire despresurizada.",
    humanBenefit: {
      tagline: "Calidez envolvente y acústica silenciosa de lujo",
      whyItMatters: "La madera natural de nogal elimina el eco de las habitaciones grandes, creando una atmósfera íntima y acogedora ideal para relajarte o platicar con amigos.",
      maintenance: "Acabado mate que no atrae polvo ni huellas. Solo se limpia con un paño de microfibra seco.",
      comfortScore: "Aislamiento térmico natural: el muro se siente tibio y agradable",
    },
    colorTone: "#3b281b",
    ambientHex: "#684833",
    shadowHex: "#1a110a",
    textureImage:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=1200&auto=format&fit=crop",
    specs: {
      origin: "Apalaches, EE.UU. / Aserrado en taller Vanden",
      supplier: "Vanden Lumber Atelier & Precision Joinery",
      thickness: "22 mm tablero macizo + 35 mm rastrel",
      density: "660 kg/m³ humedad estabilizada 8%",
      curingTime: "Aclimatación en obra: 21 días previo a fijación",
      crewYield: "8 m² por jornada (2 ebanistas calificados)",
      crewComposition: "2 Ebanistas proyectistas + 1 Ayudante de banco",
      tolerance: "± 0.2 mm en ingletes y juntas de dilatación oculta",
      fireRating: "B-s1,d0 con barniz intumescente hidrosoluble",
      colorCode: "Tinte orgánico nuez moscada / Cera vegetal carnauba",
      finishType: "Tacto poro abierto extra mate (Gloss 3%)",
    },
    hotspots: [
      {
        id: "h-ng-1",
        x: 32,
        y: 28,
        title: "Veta Continua Simétrica (Bookmatch)",
        detail: "Las láminas adyacentes son simétricas al eje central para crear un ritmo armónico natural.",
        metric: "Simetría radial 1:1",
        humanValue: "El dibujo natural de la madera fluye como un cuadro de arte gigante en tu pared.",
      },
      {
        id: "h-ng-2",
        x: 62,
        y: 64,
        title: "Fijación Oculta sin Tornillos",
        detail: "Herraje de clip en cola de milano de aluminio extruido que permite dilatación higrométrica libre.",
        metric: "Cero tornillos vistos",
        humanValue: "Ni un solo clavo o tornillo visible; acabado limpio como mueble de diseñador.",
      },
      {
        id: "h-ng-3",
        x: 48,
        y: 84,
        title: "Absorción de Eco y Ruido",
        detail: "Dorso ranurado con velo acústico negro y fibra de cáñamo que disipa reverberación en frecuencias medias.",
        metric: "NRC = 0.85",
        humanValue: "Tu departamento se siente tranquilo, sin el eco hueco de las casas comunes.",
      },
    ],
    explodedLayers: [
      {
        name: "Listón de Nogal Macizo",
        depth: "22 mm",
        material: "Nogal negro americano seleccionado",
        description: "Madera noble pulida con cera vegetal mate.",
      },
      {
        name: "Velo Acústico Fonoabsorbente",
        depth: "3 mm",
        material: "Membrana mineral ignífuga negra",
        description: "Elimina reflejos lumínicos y silencia el eco.",
      },
      {
        name: "Rastrel de Nivelación",
        depth: "35 mm",
        material: "Listones calibrados con neopreno",
        description: "Permite que la madera respire libre de humedad.",
      },
      {
        name: "Muro Soporte Base",
        depth: "120 mm",
        material: "Pared existente nivelada",
        description: "Base tratada contra humedad.",
      },
    ],
  },
  {
    id: "concreto",
    name: "Concreto Arquitectónico Pulido",
    subtitle: "Textura mineral contemporánea de carácter sobrio",
    category: "Acabado Mural Contemporáneo",
    description:
      "Revestimiento mural aligerado de hormigón arquitectónico aplicado sobre panel para no sobrecargar losas. Tratado con hidrofugantes nanométricos para un tacto suave y no quebradizo.",
    humanBenefit: {
      tagline: "Elegancia sobria y moderna que no pasa de moda",
      whyItMatters: "Aporta un fondo neutro y sofisticado que hace destacar tus obras de arte, muebles de lino y plantas de interior.",
      maintenance: "No requiere pintura ni retoques. Resiste roces sin rayarse.",
      comfortScore: "Muro fresco y moderno con presencia escultural",
    },
    colorTone: "#5a5b5d",
    ambientHex: "#8f9194",
    shadowHex: "#27282a",
    textureImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop",
    specs: {
      origin: "Atelier de Acabados Vanden",
      supplier: "Vanden Mineral Surfaces",
      thickness: "12 mm panel aligerado",
      density: "1,200 kg/m³ panel aligerado",
      curingTime: "Instalación en seco en 48 horas",
      crewYield: "15 m² por jornada",
      crewComposition: "2 Instaladores de carpintería y acabados",
      tolerance: "± 0.5 mm en juntas",
      fireRating: "A1 Incombustible",
      colorCode: "Gris basalto neutro",
      finishType: "Mate sedoso al tacto",
    },
    hotspots: [
      {
        id: "h-cc-1",
        x: 35,
        y: 40,
        title: "Perforación Decorativa de Moño",
        detail: "Detalle geométrico de diseño arquitectónico con tapón de precisión.",
        metric: "Ø 28 mm",
        humanValue: "El toque distintivo de la arquitectura de autor de galerías internacionales.",
      },
      {
        id: "h-cc-2",
        x: 70,
        y: 25,
        title: "Aristas Suaves",
        detail: "Bisel milimétrico para evitar filos cortantes.",
        metric: "Bisel 2 mm",
        humanValue: "Pared suave al tacto, totalmente segura para niños y mascotas.",
      },
    ],
    explodedLayers: [
      {
        name: "Piel de Cemento Pulido",
        depth: "4 mm",
        material: "Microcemento de alta densidad sellado",
        description: "Capa visible con textura mineral continua.",
      },
      {
        name: "Panel de Soporte Aligerado",
        depth: "8 mm",
        material: "Tablero de fibrocemento o silicato de calcio",
        description: "Aporta rigidez sin peso excesivo a la estructura.",
      },
      {
        name: "Bastidor Oculto",
        depth: "30 mm",
        material: "Perfiles de aluminio con clips de anclaje",
        description: "Fijación limpia y registrable.",
      },
      {
        name: "Muro de Fondo",
        depth: "120 mm",
        material: "Pared del departamento",
        description: "Muro original sin necesidad de picar escombros.",
      },
    ],
  },
  {
    id: "cal",
    name: "Estuco a la Cal Apagada Tradicional",
    subtitle: "Muros minerales transpirables con textura suave como pergamino",
    category: "Revoque Mineral Natural",
    description:
      "Mortero de cal grasa apagada en balsa por más de 180 días con polvo de mármol. Revestimiento 100% natural libre de plásticos que regula la humedad y aporta una textura satinada que refleja la luz natural de forma poética.",
    humanBenefit: {
      tagline: "Salud, aire puro y una luz natural envolvente",
      whyItMatters: "La cal es un material vivo y ecológico que respira: regula la humedad de tu recámara, purifica el aire de contaminantes y previene el moho sin químicos tóxicos.",
      maintenance: "Antiestático: repele el polvo de forma natural. Se limpia con un trapo suave.",
      comfortScore: "Ambiente fresco, puro y libre de alergias",
    },
    colorTone: "#d8d3c5",
    ambientHex: "#eae6dc",
    shadowHex: "#524f46",
    textureImage:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
    specs: {
      origin: "Andalucía / Formulación artesanal Vanden",
      supplier: "Vanden Mineral Artisans Cooperative",
      thickness: "4.0 mm en 3 capas finas",
      density: "1,550 kg/m³ mineral cristalizado",
      curingTime: "30 días de carbonatación al aire",
      crewYield: "15 m² por jornada",
      crewComposition: "1 Maestro Revocador + 1 Oficial",
      tolerance: "Textura orgánica sedosa",
      fireRating: "Euroclase A1 Incombustible",
      colorCode: "Blanco pergamino travertino",
      finishType: "Planchado a fuego con cera de abejas",
    },
    hotspots: [
      {
        id: "h-cl-1",
        x: 30,
        y: 45,
        title: "Regulación Natural de Humedad",
        detail: "Absorbe el exceso de vapor y lo libera gradualmente, equilibrando el ambiente.",
        metric: "Permeabilidad µ = 10",
        humanValue: "Tu recámara se mantiene fresca en verano y confortable en invierno.",
      },
      {
        id: "h-cl-2",
        x: 65,
        y: 38,
        title: "Planchado con Cera de Abejas",
        detail: "Bruñido tradicional que sella suavemente la superficie sin plásticos.",
        metric: "Cera virgen natural",
        humanValue: "Tacto agradable como piel de durazno que difumina la luz del sol.",
      },
    ],
    explodedLayers: [
      {
        name: "Enlucido Satinado a Llana",
        depth: "1.5 mm",
        material: "Cal apagada añeja + polvo de mármol fino",
        description: "Capa visible sedosa al tacto.",
      },
      {
        name: "Cuerpo Base de Agarre",
        depth: "2.5 mm",
        material: "Mortero de cal con arena silícea seleccionada",
        description: "Aporta cuerpo y planimetría al muro.",
      },
      {
        name: "Imprimación Mineral",
        depth: "0.2 mm",
        material: "Silicato potásico penetrante",
        description: "Consolida el soporte existente.",
      },
      {
        name: "Muro Existente",
        depth: "140 mm",
        material: "Pared del departamento",
        description: "Pared existente saneada.",
      },
    ],
  },
];

// 3 CONGRUENT, REALISTIC BEFORE/AFTER ROOM TRANSFORMATIONS (Unfurnished/Empty vs Styled/Furnished)
export const BEFORE_AFTER_SPACES: BeforeAfterSpace[] = [
  {
    id: "sala-principal",
    title: "Sala de Estar Principal",
    roomType: "Sala / Living Room",
    location: "Polanco, CDMX",
    scope: "Diseño Interior, Ebanistería & Amueblado Completo",
    duration: "10 semanas de diseño y montaje",
    // REAL UNFURNISHED/EMPTY LIVING ROOM: Bare floor, plain cold white walls, empty window, stark empty shell
    beforeImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
    // FINISHED DESIGNED LIVING ROOM: Same perspective with warm walnut paneling, curved linen sofa, warm fireplace, ambient lighting
    afterImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    beforeTitleText: "Departamento Vacío: Frío, desolado y sin personalidad",
    afterTitleText: "Intervención Vanden: Sala cálida de autor con nogal y luz rasante",
    summaryBefore:
      "Paredes blancas desnudas, piso plano sin calidez, cables improvisados y eco al hablar.",
    summaryAfter:
      "Panelado continuo de nogal americano, chimenea integrada, sofá curvo de lino marfil, iluminación indirecta cálida (2700K) y tapete de lana virgen.",
    humanDifference:
      "De un departamento frío y vacío a una sala acogedora y elegante, lista para disfrutar con tu familia o recibir invitados con orgullo.",
    annotations: [
      {
        id: "ann-sala-1",
        x: 25,
        y: 40,
        beforeTitle: "Pared blanca vacía y sin textura",
        beforeDesc: "Muro plano de yeso que amplifica el eco de la habitación.",
        afterTitle: "Lambrín continuo de nogal americano",
        afterDesc: "Madera noble a medida con repisas flotantes e iluminación oculta.",
        humanBenefit: "Aporta calidez inmediata y elimina por completo el eco de la sala.",
      },
      {
        id: "ann-sala-2",
        x: 75,
        y: 45,
        beforeTitle: "Foco de techo central que deslumbra",
        beforeDesc: "Luz blanca plana que hace que el departamento parezca una oficina.",
        afterTitle: "Iluminación escenográfica indirecta (2700K)",
        afterDesc: "Luz cálida rasante en plafón perimetral y lámparas de diseño de latón.",
        humanBenefit: "Ambiente íntimo y relajante al llegar por la noche; cero deslumbramientos.",
      },
      {
        id: "ann-sala-3",
        x: 50,
        y: 82,
        beforeTitle: "Piso desnudo y frío",
        beforeDesc: "Suelo sin muebles ni textura que se siente gélido al pisar.",
        afterTitle: "Tapete de lana mineral + Sofá modular de lino",
        afterDesc: "Mobiliario a medida con telas antimanchas de tacto sumamente suave.",
        humanBenefit: "Pisar sobre una textura suave y descansar en un sofá cómodo y ergonómico.",
      },
    ],
  },
  {
    id: "cocina-comedor",
    title: "Cocina Abierta & Comedor Social",
    roomType: "Cocina & Comedor",
    location: "Lomas de Chapultepec, CDMX",
    scope: "Remodelación de Cocina, Isla de Cuarcita & Iluminación",
    duration: "8 semanas",
    // OUTDATED/EMPTY KITCHEN & DINING: Plain empty dining/kitchen shell, stark walls
    beforeImage:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop",
    // STUNNING LUXURY BESPOKE KITCHEN: Quartzite island, fluted oak cabinetry, warm brass pendant lamp
    afterImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
    beforeTitleText: "Espacio Genérico: Barra básica, muebles desactualizados y poca luz",
    afterTitleText: "Cocina de Interiorista: Isla monolítica de cuarcita e iluminación puntual",
    summaryBefore:
      "Muebles con herrajes ruidosos, barra genérica de obra y falta de almacenaje elegante.",
    summaryAfter:
      "Isla monolítica de cuarcita Taj Mahal, gavetas ocultas con apertura al toque, campana extractora integrada y mesa de comedor en roble macizo.",
    humanDifference:
      "Convertir la cocina en el corazón social de tu casa: cocinar mientras platicas con tus invitados en un entorno impecable.",
    annotations: [
      {
        id: "ann-coc-1",
        x: 35,
        y: 42,
        beforeTitle: "Gabinetes desorganizados y visibles",
        beforeDesc: "Electrodomésticos sobre la barra y cables a la vista.",
        afterTitle: "Almacenaje oculto a paño en roble ahumado",
        afterDesc: "Módulos de piso a techo con puertas escamoteables que ocultan cafetera y vajilla.",
        humanBenefit: "Tu cocina se ve siempre limpia y ordenada en segundos.",
      },
      {
        id: "ann-coc-2",
        x: 65,
        y: 65,
        beforeTitle: "Barra estrecha con bancos incómodos",
        beforeDesc: "Superficie de laminado que se mancha fácilmente con salsas o aceite.",
        afterTitle: "Isla monolítica de cuarcita Taj Mahal",
        afterDesc: "Piedra natural apomazada resistente a cortes, calor y líquidos.",
        humanBenefit: "Superficie indestructible donde puedes cortar, amasar y servir vino sin temor.",
      },
    ],
  },
  {
    id: "recamara-principal",
    title: "Recámara Principal / Master Suite",
    roomType: "Dormitorio Principal",
    location: "Bosques de las Lomas, CDMX",
    scope: "Interiorismo de Suite, Cabecero a Medida & Textiles",
    duration: "6 semanas",
    // EMPTY BARE BEDROOM: Blank walls, no furniture, plain room
    beforeImage:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop",
    // LUXURY MASTER BEDROOM: Wood & linen headboard wall to wall, sheer curtains, bedside sconces
    afterImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    beforeTitleText: "Recámara Vacía: Sin aislamiento acústico, paredes frías y eco",
    afterTitleText: "Suite Serena: Cabecero integral de nogal, lino y luz de lectura",
    summaryBefore:
      "Cuarto frío sin amueblar, sin cortinas blackout y con sensación de vacío.",
    summaryAfter:
      "Cabecero corrido de pared a pared tapizado en lino y madera, mesas de noche flotantes con cargadores inalámbricos ocultos, cortinas de doble riel y vestidor integrado.",
    humanDifference:
      "Dormir en un santuario silencioso diseñado especialmente para tu descanso profundo y confort diario.",
    annotations: [
      {
        id: "ann-rec-1",
        x: 40,
        y: 45,
        beforeTitle: "Pared fría sin respaldo de cama",
        beforeDesc: "Recargar la espalda en el muro frío para leer antes de dormir.",
        afterTitle: "Cabecero corrido tapizado en lino y piel",
        afterDesc: "Panel acolchado con iluminación tenue integrada de lectura.",
        humanBenefit: "Respaldo suave y ergonómico para leer o ver televisión con total comodidad.",
      },
      {
        id: "ann-rec-2",
        x: 75,
        y: 55,
        beforeTitle: "Entrada de luz excesiva por la mañana",
        beforeDesc: "Sin cortinas a medida que filtren los rayos del sol al amanecer.",
        afterTitle: "Cortinas de lino natural con riel motorizado",
        afterDesc: "Sistema dual: visillo traslúcido para el día y blackout hermético para la noche.",
        humanBenefit: "Despierta a la hora que tú decidas sin que el sol te moleste.",
      },
    ],
  },
];

// INTERIOR DESIGN FURNITURE & DECOR PIECES FOR DRAG & DROP
export const DECOR_OBJECTS: DecorObject[] = [
  {
    id: "obj-lamp",
    name: "Lámpara de Pie en Latón",
    category: "Iluminación de Autor",
    dimensions: "155 cm altura",
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 150,
    description: "Luminaria escultural con pantalla cónica y dimmer de luz cálida.",
  },
  {
    id: "obj-armchair",
    name: "Sillón Lounge en Lino Marfil",
    category: "Mobiliario a Medida",
    dimensions: "85 x 85 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 190,
    description: "Sillón curvo tapizado en lino belga con patas de roble macizo.",
  },
  {
    id: "obj-art",
    name: "Cuadro Minimalista Texturizado",
    category: "Curaduría de Arte",
    dimensions: "120 x 90 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 170,
    description: "Pintura al óleo sobre lino con relieves minerales en blanco roto.",
  },
  {
    id: "obj-mirror",
    name: "Espejo de Silueta Orgánica",
    category: "Accesorios de Pared",
    dimensions: "110 x 70 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 140,
    description: "Espejo biselado de contorno fluido con marco enlatonado sutil.",
  },
  {
    id: "obj-shelf",
    name: "Repisa Flotante de Nogal",
    category: "Ebanistería",
    dimensions: "160 x 22 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 210,
    description: "Repisa de madera maciza para colocar libros de arte y vasijas.",
  },
  {
    id: "obj-plant",
    name: "Ficus en Maceta de Cerámica",
    category: "Diseño Biofílico",
    dimensions: "90 cm altura",
    imageUrl:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 130,
    description: "Toque verde natural en vasija artesanal de barro negro esmaltado.",
  },
];

// PRESET UNFURNISHED / CLEAN ROOMS TO TRY
export const PRESET_ROOMS = [
  {
    id: "living-empty",
    name: "Sala Vacía (Luz Natural)",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "bedroom-empty",
    name: "Recámara sin Muebles",
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "dining-empty",
    name: "Comedor / Estancia Abierta",
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "penthouse-polanco",
    title: "Penthouse Polanco",
    subtitle: "Interiorismo integral, nogal americano y microcemento",
    category: "Residencial",
    location: "Polanco V Sección, CDMX",
    year: "2025",
    area: "420 m² de interiorismo",
    duration: "14 semanas de intervención",
    leadArchitect: "Mateo Vanden • Diseñador Principal",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop",
    description:
      "Transformación completa de un departamento en una atmósfera serena y táctil. Se sustituyeron acabados genéricos por lambrines continuos de nogal, piso de microcemento sin zoclo y mobiliario curvo diseñado a medida.",
    keyMaterials: [
      "Lambrín continuo de nogal americano al aceite",
      "Piso y muros de microcemento mineral continuo",
      "Iluminación indirecta oculta 2700K CRI 98",
      "Tapicería en lino belga marfil y piel anilina",
    ],
    cadDetails: {
      scale: "1:50 plano de amueblado y luminotecnia",
      structuralSystem: "Tabiquería aligerada acústica + cajillos de luz en plafón",
      datumElevation: "Piso 12 • Altura libre 3.10 m",
      orientation: "Sur-Sureste con luz natural filtrada",
      planElements: [
        { code: "SALA ESTAR", label: "Sofá modular curvo a medida con tapete mineral", dimension: "5.20 m x 4.80 m" },
        { code: "COMEDOR", label: "Mesa monolítica de nogal para 10 comensales", dimension: "3.20 m x 1.10 m" },
        { code: "ISLA BAR", label: "Barra oculta detrás de paneles deslizantes", dimension: "2.40 m longitud" },
        { code: "TERRAZA", label: "Salón exterior con chimenea de bioetanol", dimension: "45 m²" },
      ],
    },
  },
  {
    id: "residencia-pedregal",
    title: "Residencia Pedregal",
    subtitle: "Interiorismo residencial de atmósfera mineral y madera",
    category: "Llave en Mano",
    location: "Jardines del Pedregal, CDMX",
    year: "2025",
    area: "680 m² remodelados",
    duration: "18 semanas",
    leadArchitect: "Mateo Vanden & Sofía Carrillo",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1400&auto=format&fit=crop",
    description:
      "Diseño interior de gran escala en residencia unifamiliar. Se integraron chimeneas de travertino, carpinterías fijas empotradas, vestidores de ebanistería fina y una paleta de textiles naturales que dialogan con el jardín exterior.",
    keyMaterials: [
      "Travertino romano apomazado en chimenea y baños",
      "Roble europeo ahumado en vestidores y puertas",
      "Lámparas colgantes escultóricas de latón patinado",
      "Cortinas motorizadas en gasa de lino",
    ],
    cadDetails: {
      scale: "1:75 alzado de carpinterías fijas y despuntes",
      structuralSystem: "Adecuación interior y revestimientos de gran formato",
      datumElevation: "N.P.T. ±0.00 m",
      orientation: "Poniente con celosías de madera",
      planElements: [
        { code: "MASTER BED", label: "Cabecero corrido con iluminación de lectura embutida", dimension: "4.40 m ancho" },
        { code: "VESTIDOR", label: "Closets de cristal fumé e iluminación vertical LED", dimension: "32 m²" },
        { code: "ESTUDIO", label: "Librero flotante de nogal de doble altura", dimension: "6.0 m altura" },
      ],
    },
  },
  {
    id: "loft-coyoacan",
    title: "Casona & Estudio Coyoacán",
    subtitle: "Rehabilitación de interiores con estuco a la cal y piezas de autor",
    category: "Restauración",
    location: "Centro de Coyoacán, CDMX",
    year: "2024",
    area: "360 m²",
    duration: "12 semanas",
    leadArchitect: "Elena Rostand • Interiorista Senior",
    image:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1400&auto=format&fit=crop",
    description:
      "Intervención de interiorismo en casona protegida. Los muros se sanearon con estucos de cal transpirable y se diseñó una colección exclusiva de mobiliario en madera de cedro reciclado y herrería fina.",
    keyMaterials: [
      "Estuco a la cal apagada tradicional tono hueso",
      "Mobiliario en cedro recuperado y forja artesanal",
      "Iluminación cálida oculta en vigas de madera",
    ],
    cadDetails: {
      scale: "1:50 corte de alzado interior",
      structuralSystem: "Muros históricos consolidados con mortero de cal",
      datumElevation: "+0.15 m",
      orientation: "Patio interior 360°",
      planElements: [
        { code: "BIBLIOTECA", label: "Estantería empotrada entre vigas históricas", dimension: "8.50 m largo" },
        { code: "GALERÍA", label: "Rieles museográficos de foco rasante", dimension: "14 m corridos" },
      ],
    },
  },
  {
    id: "residencia-lomas",
    title: "Villa Lomas",
    subtitle: "Interiorismo residencial contemporáneo y cocina de autor",
    category: "Residencial",
    location: "Lomas de Chapultepec, CDMX",
    year: "2025",
    area: "520 m² de interiorismo",
    duration: "16 semanas",
    leadArchitect: "Mateo Vanden",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop",
    description:
      "Remodelación integral de interiores para familia joven. Espacios abiertos, cocina con isla de mármol y comedor integrado que fluye hacia el jardín mediante canceles ocultos.",
    keyMaterials: [
      "Mármol Calacatta en cocina e isla social",
      "Panelado de encino blanqueado mate",
      "Sillones tapizados en terciopelo de algodón y lino",
    ],
    cadDetails: {
      scale: "1:50 planta de mobiliario e iluminación",
      structuralSystem: "Pisos de madera de ingeniería sobre base autonivelante",
      datumElevation: "+0.00 m",
      orientation: "Noreste",
      planElements: [
        { code: "COCINA", label: "Isla con desayunador integrado", dimension: "3.60 m x 1.20 m" },
        { code: "SALA TV", label: "Muro acústico con mueble empotrado para pantalla", dimension: "4.80 m" },
      ],
    },
  },
];

// 5-STEP INTERIOR DESIGN & RENOVATION PROCESS (NOT HEAVY CIVIL CONSTRUCTION!)
export const SITE_LOG_TIMELINE: SiteLogEntry[] = [
  {
    day: "Semana 01 - 02",
    title: "Concepto, Moodboard Sensorial & Levantamiento",
    phase: "Fase 01: Conceptualización",
    subtitle: "Definir el alma estética y funcional de tu hogar",
    description:
      "Visita técnica de levantamiento con escáner láser de interiores. Sesión de curaduría de muestras físicas de madera, telas y minerales para definir la paleta sensorial y los planos de distribución de mobiliario.",
    humanSummary:
      "Elegimos juntos la paleta de maderas, telas y acabados. Tú ves muestras reales antes de que movamos un solo mueble.",
    crafts: ["Diseñador de Interiores Principal", "Especialista en Textiles & Materiales", "Proyectista CAD"],
    metrics: {
      crewCount: 4,
      inspectionPassRate: "100%",
      toleranceChecked: "Levantamiento láser 3D con precisión milimétrica",
    },
    checklist: [
      "Presentación del dossier de diseño 3D y muestras táctiles",
      "Planos definitivos de distribución de muebles y circulaciones",
      "Definición de puntos eléctricos para lámparas y televisión oculta",
      "Catálogo de compras y fechas de entrega cerradas",
    ],
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: "Semana 03 - 05",
    title: "Adecuación de Muros, Plafones & Luz Indirecta",
    phase: "Fase 02: Arquitectura Interior",
    subtitle: "Preparar la envolvente para que la luz fluya en silencio",
    description:
      "Instalación de cajillos perimetrales de plafón para iluminación indirecta LED oculta (2700K). Corrección de planimetría en paredes y reubicación de apagadores de diseño para que queden alineados con el mobiliario.",
    humanSummary:
      "Preparamos las paredes y techos para que las luces cálidas bañen los muros sin que se vean cables ni focos feos.",
    crafts: ["Maestro Yesero de Precisión", "Técnico Electricista & Luminotécnico", "Director de Proyecto Vanden"],
    metrics: {
      crewCount: 6,
      inspectionPassRate: "99.5%",
      toleranceChecked: "Desviación menor a 0.5 mm en esquinas",
    },
    checklist: [
      "Cajillos perimetrales para tiras LED cálidas con difusor opalino",
      "Reubicación de apagadores y contactos de latón al tono de la madera",
      "Aislamiento acústico entre recámaras para privacidad total",
      "Protección hermética de áreas que no se intervienen",
    ],
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: "Semana 06 - 08",
    title: "Aplicación de Revestimientos Murales Táctiles",
    phase: "Fase 03: Pieles Minerales",
    subtitle: "El toque mineral que sustituye la pintura genérica",
    description:
      "Tendido manual de microcemento mineral continuo en muros de acento o aplicación de estuco a la cal tradicional planchado a mano. Las paredes cobran vida con textura sedosa y calidez visual.",
    humanSummary:
      "Tus paredes se transforman con materiales naturales hermosos que no se manchan y se limpian fácilmente.",
    crafts: ["Maestros Estucadores de Calicanto", "Especialistas en Microcemento"],
    metrics: {
      crewCount: 4,
      inspectionPassRate: "100%",
      toleranceChecked: "Cero juntas visibles en muros continuos",
    },
    checklist: [
      "Aplicación de sellador protector mate anti-manchas",
      "Prueba de luz rasante para verificar textura homogénea",
      "Acabado sin zoclo con regata perimetral en pisos",
      "Limpieza profunda de residuos al terminar la jornada",
    ],
    image:
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: "Semana 09 - 11",
    title: "Montaje de Ebanistería Fina & Muebles a Medida",
    phase: "Fase 04: Carpintería de Autor",
    subtitle: "Muebles empotrados que encajan como relojería",
    description:
      "Llegada e instalación de los lambrines de nogal, armarios a paño de piso a techo, repisas flotantes y puertas pivotantes previamente fabricadas en nuestro taller propio con cierre magnético suave.",
    humanSummary:
      "Instalamos los clósets, libreros y lambrines de madera fabricados en nuestro taller; puertas que cierran en absoluto silencio.",
    crafts: ["Maestros Ebanistas de Taller", "Instaladores de Herrajes Ocultos"],
    metrics: {
      crewCount: 6,
      inspectionPassRate: "99.8%",
      toleranceChecked: "Holgura constante de 2.5 mm en frentes de puertas",
    },
    checklist: [
      "Ajuste milimétrico de bisagras ocultas y correderas de extracción total",
      "Fijación invisible de lambrines sin tornillos vistos",
      "Iluminación LED integrada en el interior de armarios al abrir puertas",
      "Inspección táctil de cantos y esquinas a inglete",
    ],
    image:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: "Semana 12",
    title: "Montaje de Mobiliario, Textiles, Arte & Entrega Llave en Mano",
    phase: "Fase 05: Estilismo y Entrega",
    subtitle: "El espacio listo para ser vivido desde el primer minuto",
    description:
      "Llegada de sofás curvos, tapetes de lana, cortinas de lino confeccionadas a medida, instalación de lámparas colgantes y curaduría de cuadros y esculturas. Limpieza profunda y entrega formal de tu nuevo hogar.",
    humanSummary:
      "Llegan los sofás, tapetes, cortinas y cuadros. Entras a tu casa limpia, aromatizada y lista para disfrutar.",
    crafts: ["Equipo de Estilismo & Montaje Vanden", "Curador de Arte", "Socio Director"],
    metrics: {
      crewCount: 5,
      inspectionPassRate: "100%",
      toleranceChecked: "Revisión de 120 puntos de calidad y confort",
    },
    checklist: [
      "Calibración de escenas de luz en controles de pared y smartphone",
      "Vaporizado de cortinas de lino para caída perfecta",
      "Colocación y nivelación láser de cuadros de arte",
      "Entrega de manual de cuidado de maderas y telas con garantía",
    ],
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
  },
];

export const CRAFTS_MATRIX: CraftProfile[] = [
  {
    title: "Ebanista Proyectista de Taller",
    trade: "Carpintería arquitectónica, lambrines y mobiliario a medida",
    leadTime: "4 semanas de fabricación en taller propio",
    guild: "Atelier de Ebanistería Fina Vanden",
    responsibilities: "Selección de troncos de nogal con veta continua, ensamblado a inglete 45° y aplicación de ceras vegetales mate.",
    humanRole: "Fabrica tus armarios, libreros y lambrines a la medida exacta de tu espacio sin tornillos visibles.",
    precisionTool: "Fresadora Festool micrométrica + cepillo de acabado",
    activeCount: 5,
  },
  {
    title: "Maestro Estucador de Minerales",
    trade: "Tendido de microcemento continuo y estucos a la cal",
    leadTime: "In situ continuo durante 8 jornadas",
    guild: "Maestros Artesanos de Morteros",
    responsibilities: "Extendido manual en capas ultrafinas de 0.8 mm y sellado impermeable con barniz mate sedoso.",
    humanRole: "Aplica las paredes continuas sin juntas que hacen que tu departamento se vea amplio y limpio.",
    precisionTool: "Llanas suizas Pavan de acero inoxidable",
    activeCount: 3,
  },
  {
    title: "Diseñador de Iluminación Escenográfica",
    trade: "Cálculo de confort lumínico, luz rasante y temperatura de color",
    leadTime: "Diseño en plano + 3 días de calibración",
    guild: "Consultoría Luminotécnica Vanden",
    responsibilities: "Diseño de cajillos perimetrales, tiras LED de alto índice de reproducción cromática (CRI>98) y atenuación suave.",
    humanRole: "Asegura que tu departamento tenga una luz cálida y relajante por las noches sin focos molestos.",
    precisionTool: "Luxómetro calibrado Minolta + perfilador LED",
    activeCount: 2,
  },
  {
    title: "Tapicero Artesanal & Confección Textil",
    trade: "Sofás a medida, cortinas de lino natural y tapizados nobles",
    leadTime: "3 semanas en taller de tapicería",
    guild: "Gremio de Tapicería Fina",
    responsibilities: "Estructuras de madera de pino estufado, espuma de alta resiliencia con plumón de oca y costuras al hilo.",
    humanRole: "Confecciona sofás increíblemente cómodos y cortinas que caen con elegancia hasta el piso.",
    precisionTool: "Corte guiado por láser + remalladora textil",
    activeCount: 3,
  },
  {
    title: "Director de Proyecto & Interiorista Líder",
    trade: "Coordinación integral de diseño, compras y montaje",
    leadTime: "Acompañamiento continuo de inicio a fin",
    guild: "Dirección de Diseño Vanden",
    responsibilities: "Tu único interlocutor. Supervisa a los artesanos en obra y garantiza que el resultado sea idéntico al render 3D.",
    humanRole: "Se encarga de todo para que tú no tengas que lidiar con problemas, llamadas ni polvo.",
    precisionTool: "Escáner láser 3D + muestras físicas de materiales",
    activeCount: 2,
  },
];

export const JOINT_DETAILS: JointDetail[] = [
  {
    id: "jd-1",
    title: "Encuentro Piso-Muro con Regata de Sombra",
    code: "DET-INT-01",
    subtitle: "Regata perimetral negativa de 15 mm que sustituye el zoclo sobrepuesto",
    description:
      "Eliminamos el zócalo tradicional de madera o plástico. El muro flota 15 mm sobre el piso mediante un perfil empotrado en 'J'. Esto acentúa la verticalidad y limpieza visual de la estancia.",
    humanBenefit:
      "Despídete de los zoclos tradicionales que acumulan polvo y se ensucian con el trapeador. La pared flota moderna y despejada.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
    tolerance: "± 0.5 mm en toda la longitud de la estancia",
    principle: "Silencio visual en el plano horizontal",
    specs: [
      "Perfil de aluminio anodizado negro mate",
      "Sellador elástico de alta densidad",
      "Acabado continuo hasta la línea de sombra",
    ],
  },
  {
    id: "jd-2",
    title: "Inglete a 45° en Carpintería y Piedra",
    code: "DET-INT-02",
    subtitle: "Corte biselado continuo sin cubrecantos ni uniones toscas",
    description:
      "Las esquinas exteriores de muebles e islas no tienen molduras sobrepuestas. Ambas piezas se cortan a 45° para formar un vértice continuo que luce como una sola pieza maciza.",
    humanBenefit:
      "Tus muebles y barras lucen como bloques tallados de una sola pieza; calidad de ebanistería de alta gama.",
    image:
      "https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=800&auto=format&fit=crop",
    tolerance: "± 0.2 mm en la arista",
    principle: "Sensación de masa continua y monolítica",
    specs: [
      "Corte micrométrico en taller",
      "Adhesivo bicomponente al tono exacto de la madera o piedra",
      "Lijado manual a grano 2000",
    ],
  },
  {
    id: "jd-3",
    title: "Puertas Ocultas a Paño sin Marco",
    code: "DET-INT-03",
    subtitle: "La puerta desaparece dentro del revestimiento de pared",
    description:
      "La puerta se instala al ras del muro con bisagras pivotantes ocultas. Cuando está cerrada, el revestimiento de nogal o microcemento continúa ininterrumpido a través de ella.",
    humanBenefit:
      "Cuando la puerta está cerrada, nadie sabe que hay un baño o clóset detrás; es una pared de madera perfecta.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    tolerance: "Holgura perimetral fija de 2.5 mm",
    principle: "La puerta es un fragmento de muro móvil",
    specs: [
      "Bisagras pivotantes ocultas con freno hidráulico",
      "Cerradura magnética silenciosa",
      "Mismo acabado en puerta y pared",
    ],
  },
];

export const STUDIO_METRICS = {
  sqmDelivered: "14,200 m²",
  sqmLabel: "Espacios de interiorismo transformados",
  supervisionHours: "100%",
  supervisionLabel: "Diseño, fabricación y montaje llave en mano",
  onTimeRate: "99.1%",
  onTimeLabel: "Proyectos entregados en tiempo pactado",
  warrantyYears: "5 años",
  warrantyLabel: "Garantía en ebanistería y acabados",
};

export const FAQ_ITEMS = [
  {
    q: "¿Qué incluye el servicio de interiorismo integral llave en mano de Atelier Vanden?",
    a: "Nos encargamos de absolutamente todo: desde el concepto de diseño y planos 3D, hasta la fabricación de muebles a medida en nuestro taller de ebanistería, aplicación de acabados en muros, plafones con luz indirecta, cortinas, selección de tapetes, luminarias de autor y colocación final de cuadros.",
  },
  {
    q: "¿Tengo que lidiar con albañiles, carpinteros o compras de materiales?",
    a: "No, para nada. Tienes un solo Director de Proyecto asignado que coordina a nuestro propio equipo de carpinteros, instaladores y proveedores. Tú no recibes llamadas de obra ni compras nada por tu cuenta; nosotros te entregamos el departamento limpio y listo para habitar.",
  },
  {
    q: "¿Cómo garantizan que los muebles y acabados se verán como en el diseño?",
    a: "Antes de fabricar, te presentamos muestras reales en físico: madera de nogal con su veta real, muestras de microcemento aplicado y telas de lino para que las toques y sientas la textura. Además, nuestros muebles se fabrican en nuestro propio taller, por lo que controlamos cada milímetro.",
  },
  {
    q: "¿Puedo conservar algunos muebles u obras de arte que ya tengo?",
    a: "Por supuesto. En la sesión inicial medimos y fotografiamos las piezas de valor sentimental o artístico que deseas conservar y las integramos armoniosamente en la nueva propuesta de interiorismo.",
  },
  {
    q: "¿Cuánto tiempo suele tomar la transformación de un departamento?",
    a: "Un proyecto residencial completo suele requerir de 8 a 12 semanas en total: 3 semanas de diseño y selección de materiales, y de 5 a 8 semanas de fabricación en taller y montaje limpio en el inmueble.",
  },
];
