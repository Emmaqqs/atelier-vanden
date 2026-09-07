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
    x: number; // percentage
    y: number; // percentage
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
  location: string;
  scope: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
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
    name: "Microcemento Mineral Calicanto",
    subtitle: "Continuidad monolítica sin juntas de dilatación",
    category: "Revestimiento Mineral",
    description:
      "Polímero mineral base cal aérea y cuarzo micronizado aplicado manualmente en cuatro manos cruzadas de 0.8 mm. Sellado con barniz poliuretánico bicomponente mate de poro cerrado con nula absorción capilar.",
    humanBenefit: {
      tagline: "Limpieza sin esfuerzo y sensación de amplitud infinita",
      whyItMatters: "Al no tener ranuras ni boquillas como los azulejos convencionales, la suciedad no se acumula jamás y el espacio se siente el doble de amplio y luminoso.",
      maintenance: "Se limpia fácilmente con un paño húmedo y jabón neutro. Es 100% impermeable a manchas de café o vino.",
      comfortScore: "Tacto sedoso natural a temperatura templada",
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
      crewComposition: "1 Maestro Estucador + 1 Oficial Pulidor + 1 Auxiliar",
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
        title: "Poro Abierto Nivel Cero",
        detail: "Impregnación hidrofugante con siloxano coloidal que repele aceites sin alterar la transpirabilidad del muro.",
        metric: "Absorción < 0.02%",
        humanValue: "Cero manchas de grasa o líquidos derramados; no absorbe olores de cocina.",
      },
      {
        id: "h-mc-2",
        x: 68,
        y: 52,
        title: "Esquina Viva a 90° Rectificada",
        detail: "Vértice armado con cantonera oculta de fibra de carbono para evitar desportillamientos por impacto accidental.",
        metric: "Tolerancia ±0.2 mm",
        humanValue: "Las esquinas resisten golpes de maletas o aspiradoras sin desportillarse jamás.",
      },
      {
        id: "h-mc-3",
        x: 44,
        y: 78,
        title: "Transición Piso-Muro sin Zoclo",
        detail: "Regata perimetral negativa de 15x15 mm que permite el despegue visual del plano vertical.",
        metric: "Junta de sombra 15 mm",
        humanValue: "Diseño minimalista puro; el muro parece flotar elegantemente sobre el piso.",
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
        description: "Absorbe tensiones térmicas y micropandeos del sustrato de soporte.",
      },
      {
        name: "Base de Nivelación Polimérica",
        depth: "4.0 mm",
        material: "Mortero cementicio tixotrópico de alta adherencia",
        description: "Garantiza una planimetría perfecta previo al tendido decorativo.",
      },
      {
        name: "Muro de Carga / Bastidor Estructural",
        depth: "150 mm",
        material: "Bloque macizo o panel de yeso Knauf Diamant",
        description: "Núcleo estructural portante con aislamiento de lana mineral 50 mm.",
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
      tagline: "Calidez envolvente y acústica de sala de conciertos",
      whyItMatters: "La madera natural elimina el molesto eco de las habitaciones grandes, creando una atmósfera íntima y acogedora ideal para descansar o conversar.",
      maintenance: "Barnizado con protección mate que repele el polvo. No requiere encerados complicados.",
      comfortScore: "Aislamiento térmico natural; la pared se siente tibia al tacto",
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
        title: "Cotejo de Veta en Libro Abierto (Bookmatch)",
        detail: "Las láminas adyacentes son simétricas al eje central para crear un ritmo armónico natural.",
        metric: "Simetría radial 1:1",
        humanValue: "El dibujo de la madera fluye como una obra de arte simétrica a lo largo de toda la pared.",
      },
      {
        id: "h-ng-2",
        x: 62,
        y: 64,
        title: "Fijación Mecánica Oculta",
        detail: "Herraje de clip en cola de milano de aluminio extruido que permite dilatación higrométrica libre.",
        metric: "Cero tornillos vistos",
        humanValue: "Ni un solo clavo o tornillo visible; la madera respira sin pandearse con los cambios de clima.",
      },
      {
        id: "h-ng-3",
        x: 48,
        y: 84,
        title: "Absorción Acústica Microperforada",
        detail: "Dorso ranurado con velo acústico negro y fibra de cáñamo que disipa reverberación en frecuencias medias.",
        metric: "NRC = 0.85",
        humanValue: "Silencio total: tu casa tiene la paz y tranquilidad de una suite de hotel cinco estrellas.",
      },
    ],
    explodedLayers: [
      {
        name: "Listón de Nogal Macizo Estabilizado",
        depth: "22 mm",
        material: "Nogal negro americano seleccionado corte radial",
        description: "Perfil moldurado a cuatro caras con bisel de 1 mm para sombra fina.",
      },
      {
        name: "Membrana Acústica Fonoabsorbente",
        depth: "3 mm",
        material: "Velo mineral ignífugo negro 180 g/m²",
        description: "Elimina reflejos lumínicos en las ranuras y absorbe reverberación.",
      },
      {
        name: "Rastrelado y Cámara de Despresurización",
        depth: "35 mm",
        material: "Madera laminada microcalibrada con neopreno antivibratorio",
        description: "Canaliza ventilación posterior para prevenir curvaturas por humedad.",
      },
      {
        name: "Muro Soporte Base",
        depth: "120 mm",
        material: "Bloque o tabique con barrera de vapor",
        description: "Tratado previamente con pintura impermeabilizante mineral.",
      },
    ],
  },
  {
    id: "concreto",
    name: "Concreto Aparente Encofrado Fenólico",
    subtitle: "Textura pétrea virgen con modulación de moños a 60x60",
    category: "Hormigón Visto",
    description:
      "Vaciado monolítico con cemento CPC 40 blanco y agregados basálticos de granulometría controlada. Desencofrado con tableros fenólicos de abedul finlandés plastificado para una tez de seda y aristas nítidas.",
    humanBenefit: {
      tagline: "Eternidad y carácter que no necesita mantenimiento jamás",
      whyItMatters: "Un muro de concreto bien ejecutado es para siempre: no requiere pintura periódica ni se raya con el uso diario.",
      maintenance: "Cero mantenimiento. Si con los años adquiere pátina, se ve aún más noble y bello.",
      comfortScore: "Masa térmica fresca en verano y cálida en invierno",
    },
    colorTone: "#5a5b5d",
    ambientHex: "#8f9194",
    shadowHex: "#27282a",
    textureImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop",
    specs: {
      origin: "Planta de dosificación in situ Vanden",
      supplier: "Mezcla propietaria Vanden Arch-Concrete F'c=350",
      thickness: "200 mm espesor estructural macizo",
      density: "2,420 kg/m³ compactado por vibrado de alta frecuencia",
      curingTime: "28 días de hidratación continua con membrana curadora",
      crewYield: "1 muro completo por ciclo de colado de 48h",
      crewComposition: "1 Maestro Fierrero + 2 Carpinteros de obra negra + 4 Coladores",
      tolerance: "± 1.0 mm en plomo vertical cada 3.00 m de altura",
      fireRating: "REI 240 (Resistencia estructural 4 horas)",
      colorCode: "Gris basalto neutro Munsell N 6.5/",
      finishType: "Superficie natural con impronta de encofrado finlandés",
    },
    hotspots: [
      {
        id: "h-cc-1",
        x: 35,
        y: 40,
        title: "Perforación Cónica de Moño Sellada",
        detail: "Tapón cónico de mortero idéntico con sello de neopreno hidrófilo y retiro de 10 mm respecto a la cara vista.",
        metric: "Ø 28 mm modulado",
        humanValue: "Detalle geométrico icónico del diseño contemporáneo de museos.",
      },
      {
        id: "h-cc-2",
        x: 70,
        y: 25,
        title: "Junta de Estanqueidad Fenólica",
        detail: "Remate biselado entre paneles que previene escurrimiento de lechada de cemento durante el vibrado interno.",
        metric: "Bisel 2 mm x 45°",
        humanValue: "Superficie suave como seda al pasar la mano; cero rebabas ásperas.",
      },
      {
        id: "h-cc-3",
        x: 48,
        y: 72,
        title: "Matriz de Árido Basáltico Visible",
        detail: "Distribución uniforme de arena de cuarzo y gravilla volcánica sin oquedades ni nidos de grava.",
        metric: "Porosidad superficial < 1.5%",
        humanValue: "Piedra maciza y duradera que aisla el ruido de la calle.",
      },
    ],
    explodedLayers: [
      {
        name: "Piel Aparente Compactada",
        depth: "15 mm",
        material: "Pasta de cemento CPC enriquecida con microsílice",
        description: "Capa de contacto con el molde fenólico con acabado terso y mate.",
      },
      {
        name: "Armadura Electrosoldada y Varilla Grado 42",
        depth: "50 mm",
        material: "Acero corrugado ASTM A615 de 1/2 pulg con separadores plásticos",
        description: "Calculado para resistir esfuerzos cortantes y sismo con recubrimiento de 40 mm.",
      },
      {
        name: "Núcleo Estructural F'c 350 kg/cm²",
        depth: "100 mm",
        material: "Concreto autocompactable con aditivo reductor de agua",
        description: "Vaciado continuo sin juntas frías asistido por agujas de agitación interna.",
      },
      {
        name: "Barrera Térmica Interior",
        depth: "35 mm",
        material: "Panel de poliisocianurato PIR revestido en lámina de aluminio",
        description: "Aísla térmicamente el muro para evitar puentes térmicos en fachada.",
      },
    ],
  },
  {
    id: "cal",
    name: "Estuco a la Cal Apagada Tradicional",
    subtitle: "Alquimia mineral transpirable con pigmentación de óxidos de hierro",
    category: "Revoque Histórico",
    description:
      "Mortero de cal grasa apagada en balsa por más de 180 días, arenas de mármol de Macael y puzolanas volcánicas. Carbonata lentamente al absorber CO₂ del aire, endureciendo como piedra natural con los años.",
    humanBenefit: {
      tagline: "Salud y pureza de aire libre de químicos y alergias",
      whyItMatters: "La cal mineral respira activamente: regula la humedad de tu hogar de forma natural y elimina bacterias y moho sin pesticidas ni pinturas plásticas tóxicas.",
      maintenance: "Antiestático: no atrae polvo. Se limpia pasando un trapo seco suave.",
      comfortScore: "Filtro natural que purifica el aire de la estancia",
    },
    colorTone: "#d8d3c5",
    ambientHex: "#eae6dc",
    shadowHex: "#524f46",
    textureImage:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
    specs: {
      origin: "Andalucía / Apagado artesanal en laboratorio Vanden",
      supplier: "Vanden Mineral Artisans Cooperative",
      thickness: "6.0 mm en 3 capas progresivas",
      density: "1,620 kg/m³ mineral cristalizado",
      curingTime: "90 días de carbonatación al aire (pH alcalino bactericida natural)",
      crewYield: "15 m² por jornada de acabado fino",
      crewComposition: "1 Maestro Revocador + 1 Auxiliar de amasado manual",
      tolerance: "Textura orgánica libre con planimetría general de ± 1.0 mm",
      fireRating: "Euroclase A1 Incombustible absoluto",
      colorCode: "Blanco pergamino travertino mineral",
      finishType: "Planchado a fuego con jabón potásico y cera virgen de abejas",
    },
    hotspots: [
      {
        id: "h-cl-1",
        x: 30,
        y: 45,
        title: "Cristalización de Calcita Natural",
        detail: "La reacción química convierte el hidróxido de calcio en carbonato de calcio idéntico al mármol natural.",
        metric: "Captura activa de CO₂",
        humanValue: "Conforme pasan los años, la pared se vuelve más dura y resistente en lugar de envejecer mal.",
      },
      {
        id: "h-cl-2",
        x: 65,
        y: 38,
        title: "Regulación Higrométrica Pasiva",
        detail: "Absorbe humedad ambiental en días lluviosos y la libera en épocas secas, previniendo hongos y bacterias.",
        metric: "Permeabilidad al vapor µ = 10",
        humanValue: "Ambiente fresco y seco; dile adiós para siempre a los hongos en esquinas o malos olores.",
      },
      {
        id: "h-cl-3",
        x: 46,
        y: 80,
        title: "Jabón Potásico Planchado",
        detail: "Saponificación superficial que confiere resistencia al agua directa sin crear película plástica.",
        metric: "Acabado táctil sedoso",
        humanValue: "Tacto suave y aterciopelado con un suave brillo satinado que difumina la luz del sol.",
      },
    ],
    explodedLayers: [
      {
        name: "Enlucido Fino Planchado a Espátula",
        depth: "1.5 mm",
        material: "Cal añeja micronizada + polvo de mármol 0.1 mm",
        description: "Capa final bruñida que refleja la luz natural de forma difusa y envolvente.",
      },
      {
        name: "Arriccio / Cuerpo Intermedio",
        depth: "3.0 mm",
        material: "Cal aérea + arena silícea seleccionada 0.5 mm",
        description: "Proporciona el cuerpo de absorción y resistencia mecánica estructural.",
      },
      {
        name: "Rinzaffo / Agarre Base",
        depth: "2.0 mm",
        material: "Lechada de cal con puzolana romana",
        description: "Ancla físicamente al soporte eliminando riesgo de delaminación.",
      },
      {
        name: "Soporte de Ladrillo de Barro Cocido",
        depth: "140 mm",
        material: "Tabique recocido artesanal pegado con mortero de cal",
        description: "Muro transpirable tradicional con excelente masa térmica.",
      },
    ],
  },
];

// 3 REAL SPACES FOR BEFORE/AFTER COMPARISON
export const BEFORE_AFTER_SPACES: BeforeAfterSpace[] = [
  {
    id: "penthouse-polanco",
    title: "Penthouse Polanco",
    location: "Polanco V Sección, CDMX",
    scope: "Reforma Integral Llave en Mano",
    duration: "24 semanas de ejecución",
    // RAW DEMOLITION SITE: Orange conduits, bare bricks, dust, ladder, raw slab
    beforeImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop",
    // LUXURY FINISHED LIVING SPACE: Warm walnut lambrin, hidden indirect lighting, fireplace, serene ambience
    afterImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    summaryBefore:
      "Muros agrietados de tabique, ductería eléctrica expuesta en manguera naranja y losas descolgadas.",
    summaryAfter:
      "Espacio habitable de materialidad pura con panelado continuo de nogal, iluminación rasante cálida y piso mineral sin zoclo.",
    humanDifference:
      "Pasar del estrés de una demolición ruidosa a un refugio silencioso donde cada detalle te invita a respirar con calma.",
    annotations: [
      {
        id: "pol-1",
        x: 28,
        y: 35,
        beforeTitle: "Instalación eléctrica expuesta y ductos sueltos",
        beforeDesc: "Riesgo de corto circuito, cables colgando y tubos naranjas en paramentos.",
        afterTitle: "Luz indirecta cálida empotrada (2700K)",
        afterDesc: "Tiras LED CRI>98 ocultas en cajón perimetral que bañan la pared de luz sin deslumbrar.",
        humanBenefit: "Iluminación suave y descansada para la vista al llegar por la noche.",
      },
      {
        id: "pol-2",
        x: 72,
        y: 45,
        beforeTitle: "Muro de ladrillo crudo con ranuras",
        beforeDesc: "Paredes desniveladas con parches de yeso viejo y huecos de cajas eléctricas.",
        afterTitle: "Lambrín continuo de nogal macizo",
        afterDesc: "Ebanistería a medida con puertas pivotantes enrasadas que ocultan el área de servicio.",
        humanBenefit: "Sensación de orden y limpieza absoluta; las puertas desaparecen en la madera.",
      },
      {
        id: "pol-3",
        x: 50,
        y: 80,
        beforeTitle: "Firme irregular de concreto con escombro",
        beforeDesc: "Suelo desnivelado y polvoso que ensuciaba cualquier alfombra o calzado.",
        afterTitle: "Piso continuo de caliza apomazada",
        afterDesc: "Placas rectificadas sin boquillas visibles y regata de sombra perimetral de 15 mm.",
        humanBenefit: "Pisar descalzo sobre una piedra suave y fresca en verano, tibia en invierno.",
      },
    ],
  },
  {
    id: "residencia-pedregal",
    title: "Residencia Pedregal",
    location: "Jardines del Pedregal, CDMX",
    scope: "Obra Nueva Completa",
    duration: "42 semanas de ejecución",
    // RAW STRUCTURAL SITE: Steel reinforcement rebar, wooden formwork, concrete mixer
    beforeImage:
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1600&auto=format&fit=crop",
    // MONOLITHIC FINISHED ARCHITECTURE: Double height glass, basalt stone, serene reflecting pool
    afterImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    summaryBefore:
      "Cimbra de madera virgen, varillas de acero expuestas al sol y excavación profunda en roca volcánica.",
    summaryAfter:
      "Volumen monolítico en concreto negro martelinado, ventanales de 4 metros y jardín de sombra interior.",
    humanDifference:
      "De la violencia de la excavación y el acero a la serenidad de una casa que dialoga con la naturaleza circundante.",
    annotations: [
      {
        id: "ped-1",
        x: 32,
        y: 30,
        beforeTitle: "Cimbra de losa y puntales metálicos",
        beforeDesc: "Soportes temporales cargando toneladas de concreto fresco durante el fraguado.",
        afterTitle: "Doble altura libre sin columnas intermedias",
        afterDesc: "Losa postensada de alta ingeniería que permite 12 metros de claro limpio sin apoyos.",
        humanBenefit: "Vistas panorámicas despejadas hacia el jardín sin muros que tapen la luz.",
      },
      {
        id: "ped-2",
        x: 68,
        y: 60,
        beforeTitle: "Armado de varilla corrugada 1/2 pulgada",
        beforeDesc: "Estructura antisísmica calculada para resistir fuerzas cortantes extremas.",
        afterTitle: "Muro de concreto aparente encofrado finlandés",
        afterDesc: "Superficie pétrea pura con aristas vivas y tacto de terciopelo mineral.",
        humanBenefit: "Tranquilidad total: una estructura eterna y resistente a sismos que no requiere pintura.",
      },
    ],
  },
  {
    id: "casona-coyoacan",
    title: "Casona Histórica Coyoacán",
    location: "Centro de Coyoacán, CDMX",
    scope: "Restauración Patrimonial & Modernización",
    duration: "36 semanas de ejecución",
    // RUINED AGED WALLS: Cracking plaster, damaged brick and scaffolding
    beforeImage:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1600&auto=format&fit=crop",
    // RESTORED CLOISTER & GALLERY: Limewash walls, restored cedar beams, tranquil zen courtyard
    afterImage:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1600&auto=format&fit=crop",
    summaryBefore:
      "Aplanados de cemento descascarados que asfixiaban el adobe original, humedad en cimientos y vigas carcomidas.",
    summaryAfter:
      "Morteros de cal viva que dejan respirar al inmueble, vigas de oyamel recuperadas y un claustro lleno de luz natural.",
    humanDifference:
      "Recuperar el alma histórica de una casona centenaria con todo el confort y la tecnología térmica moderna.",
    annotations: [
      {
        id: "coy-1",
        x: 35,
        y: 40,
        beforeTitle: "Muro de adobe con salitre y grietas",
        beforeDesc: "Humedad ascendente por capilaridad y desprendimiento de revoques inadecuados.",
        afterTitle: "Estuco a la cal apagada 180 días",
        afterDesc: "Revoque mineral transpirable que absorbe la humedad ambiental y purifica el aire.",
        humanBenefit: "Ambiente saludable libre de humedad y malos olores; la casa respira sola.",
      },
      {
        id: "coy-2",
        x: 65,
        y: 70,
        beforeTitle: "Vigas de madera apuntaladas con humedad",
        beforeDesc: "Madera antigua en riesgo de colapso por filtraciones de agua de lluvia.",
        afterTitle: "Estructura oculta de acero y madera estabilizada",
        afterDesc: "Refuerzo invisible que respeta la estética virreinal cumpliendo normativas del INAH.",
        humanBenefit: "El encanto y la historia de un monumento, con la seguridad de una obra nueva.",
      },
    ],
  },
];

export const DECOR_OBJECTS: DecorObject[] = [
  {
    id: "art-1",
    name: "Cuadro Monolítico Minimalista",
    category: "Arte Contemporáneo",
    dimensions: "120 x 90 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 160,
  },
  {
    id: "shelf-1",
    name: "Repisa Flotante de Nogal",
    category: "Mobiliario Fijo",
    dimensions: "180 x 25 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 200,
  },
  {
    id: "lamp-1",
    name: "Luminaria Lineal de Latón",
    category: "Iluminación de Autor",
    dimensions: "140 cm longitud",
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 180,
  },
  {
    id: "plant-1",
    name: "Bonsai Ficus en Cerámica",
    category: "Vegetación de Interior",
    dimensions: "65 cm altura",
    imageUrl:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 110,
  },
];

export const PRESET_ROOMS = [
  {
    id: "vanden-wall",
    name: "Muro de Estudio Vanden",
    image:
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "living-room",
    name: "Sala de Estar Minimalista",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "master-bedroom",
    name: "Recámara Principal",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "residencia-pedregal",
    title: "Residencia Pedregal",
    subtitle: "Monolito de basalto, agua en calma y carpintería de nogal",
    category: "Llave en Mano",
    location: "Jardines del Pedregal, CDMX",
    year: "2025",
    area: "850 m² construidos",
    duration: "42 semanas de obra",
    leadArchitect: "Arq. Mateo Vanden & Ing. Sofía Carrillo",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1400&auto=format&fit=crop",
    description:
      "Un santuario habitable edificado sobre el manto volcánico del Pedregal. La estructura de concreto pigmentado en tonos carbón dialoga con la roca virgen, integrando carpintería interior en nogal continuo y patios de silencio que capturan la luz cenital.",
    keyMaterials: [
      "Concreto basáltico aparente pigmentado",
      "Piedra volcánica local labrada a mano",
      "Lambrín de nogal americano continuo",
      "Cancelería de acero termolacado suizo con rotura de puente térmico",
    ],
    cadDetails: {
      scale: "1:75 en corte longitudinal A-A'",
      structuralSystem: "Zapatas aisladas sobre basalto + losas postensadas de 22 cm",
      datumElevation: "N.P.T. ±0.00 m (Cota topográfica 2,284.10 m.s.n.m.)",
      orientation: "Fachada principal 18° Noroeste con brise-soleil estático",
      planElements: [
        { code: "EJE 01-A", label: "Muro de contención ciclópeo de roca volcánica", dimension: "14.20 m longitud" },
        { code: "VANO C-3", label: "Ventanal corredizo empotrado en falso muro", dimension: "4.80 m x 3.10 m" },
        { code: "ZONA ESTAR", label: "Doble altura libre con viga descolgada", dimension: "6.40 m altura libre" },
        { code: "PATIO LUZ", label: "Espejo de agua con fondo de pizarra negra", dimension: "3.50 m x 8.00 m" },
      ],
    },
  },
  {
    id: "atelier-polanco",
    title: "Atelier Polanco",
    subtitle: "Rehabilitación integral de penthouse con microcemento y latón",
    category: "Residencial",
    location: "Polanco V Sección, CDMX",
    year: "2024",
    area: "420 m²",
    duration: "26 semanas",
    leadArchitect: "Arq. Mateo Vanden",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop",
    description:
      "Transformación radical de una planta libre de los años 80 en un loft sereno de materialidad pura. Se eliminaron falsos plafones para ganar 80 cm de altura, implementando piso continuo de microcemento calicanto y carpinterías integradas sin herrajes visibles.",
    keyMaterials: [
      "Microcemento mineral continuo sin juntas",
      "Latón macizo patinado al ácido en taller",
      "Madera de roble ahumado cepillado al hilo",
      "Vidrio templado texturizado fluted",
    ],
    cadDetails: {
      scale: "1:50 distribución arquitectónica",
      structuralSystem: "Refuerzo con marcos metálicos tubulares de acero estructural",
      datumElevation: "Nivel 8 (Altura total +28.40 m)",
      orientation: "Sur-Sureste con ventilación cruzada natural",
      planElements: [
        { code: "ISLA COCINA", label: "Bloque monolítico de cuarcita Taj Mahal", dimension: "3.80 m x 1.10 m" },
        { code: "PAÑO OESTE", label: "Muro de almacenaje oculto con apertura push", dimension: "11.60 m corridos" },
        { code: "TERRAZA", label: "Deck de madera de ipe sobre plots autonivelantes", dimension: "55 m² útiles" },
      ],
    },
  },
  {
    id: "pabellon-coyoacan",
    title: "Pabellón Coyoacán",
    subtitle: "Restauración patrimonial, estuco a la cal y forja artesanal",
    category: "Restauración",
    location: "Centro Histórico de Coyoacán, CDMX",
    year: "2024",
    area: "610 m²",
    duration: "36 semanas",
    leadArchitect: "Mtra. Arq. Elena Rostand",
    image:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1400&auto=format&fit=crop",
    description:
      "Recuperación meticulosa de una casona del siglo XIX catalogada por el INAH. Se consolidaron muros de adobe original con inyecciones de cal viva y se diseñó una intervención contemporánea de acero y cristal que flota sin tocar la fábrica histórica.",
    keyMaterials: [
      "Estuco de cal apagada tradicional con jabón potásico",
      "Vigas originales de pino oyamel tratadas contra xilófagos",
      "Acero rolado en caliente oxidado y sellado",
      "Piso de ladrillo artesanal cocido a leña",
    ],
    cadDetails: {
      scale: "1:100 levantamiento patrimonial y restitución",
      structuralSystem: "Muros portantes de mampostería mixta y contrafuertes",
      datumElevation: "N.P.T. +0.35 m sobre cota de banqueta",
      orientation: "Patio central claustrado con orientación cardinal 360°",
      planElements: [
        { code: "CLAUSTRO", label: "Arcada histórica consolidada con tirantes de acero", dimension: "18.0 m x 18.0 m" },
        { code: "GALERÍA", label: "Cúpula de cañón con linternilla de iluminación", dimension: "4.20 m de flecha" },
        { code: "ACCESO", label: "Portón de madera de cedro rojo con clavazón de forja", dimension: "2.80 m x 3.60 m" },
      ],
    },
  },
  {
    id: "casa-lomas",
    title: "Casa Lomas",
    subtitle: "Hormigón lavado, caliza y transiciones lumínicas cinéticas",
    category: "Llave en Mano",
    location: "Lomas de Chapultepec, CDMX",
    year: "2025",
    area: "1,150 m² construidos",
    duration: "56 semanas",
    leadArchitect: "Arq. Mateo Vanden & Arq. Lucas Soria",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop",
    description:
      "Una composición de volúmenes intersectados que juegan con el desnivel pronunciado de la cañada. La materialidad exterior de concreto con agregado de mármol lavado resiste el clima exterior mientras que el interior envuelve en cedro blanco y travertino romano.",
    keyMaterials: [
      "Concreto martelinado con árido de mármol blanco",
      "Mármol travertino romano navona apomazado",
      "Panelado de cedro blanco al aceite de lino",
      "Puertas de pivote descentrado de 3.20 m de altura",
    ],
    cadDetails: {
      scale: "1:50 sección transversal y detalle de cimentación",
      structuralSystem: "Muros Milán de contención + pilas de 18 m de profundidad",
      datumElevation: "Nivel inferior -6.50 m / Nivel azotea +7.20 m",
      orientation: "Suroeste con vistas panorámicas a la cañada boscosa",
      planElements: [
        { code: "VOLADIZO", label: "Cuerpo suspendido de 5.40 m en voladizo puro", dimension: "Longitud 9.80 m" },
        { code: "LOBBY", label: "Escalera escultórica helicoidal de acero de 12 mm", dimension: "Diámetro 2.40 m" },
        { code: "ALBERCA", label: "Espejo de agua infinity con borde desbordante", dimension: "16.0 m x 4.20 m" },
      ],
    },
  },
  {
    id: "galeria-roma",
    title: "Espacio Galería Roma",
    subtitle: "Contenedor neutro para arte contemporáneo con iluminación museográfica",
    category: "Comercial",
    location: "Colonia Roma Norte, CDMX",
    year: "2024",
    area: "340 m²",
    duration: "20 semanas",
    leadArchitect: "Arq. Mateo Vanden",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
    blueprintImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1400&auto=format&fit=crop",
    description:
      "Un espacio expositivo donde la arquitectura desaparece en favor de la obra plástica. Muros acústicos con acabado de mortero a la cal sin brillo, carriles electrificados DALI embutidos y piso de terrazo colado en sitio con árido negro.",
    keyMaterials: [
      "Terrazo continuo in situ con ligante epóxico mate",
      "Sistemas de riel DALI motorizados con atenuación de 0 a 100%",
      "Aislamiento de lana de roca de 70 kg/m³ en muros perimetrales",
    ],
    cadDetails: {
      scale: "1:50 planta museográfica y luminotecnia",
      structuralSystem: "Estructura metálica vista con protección ignífuga",
      datumElevation: "N.P.T. +0.10 m",
      orientation: "Norte puro para ingreso de luz cenital indirecta constante",
      planElements: [
        { code: "SALA PRINCIPAL", label: "Muro ciego continuo de exhibición de gran formato", dimension: "18.5 m x 4.8 m" },
        { code: "LUCERNARIO", label: "Domo de cristal filtrante UV 99.8%", dimension: "3.0 m x 12.0 m" },
      ],
    },
  },
];

export const SITE_LOG_TIMELINE: SiteLogEntry[] = [
  {
    day: "Día 01 - 15",
    title: "Trazos de Precisión & Desmantelamiento Quirúrgico",
    phase: "Fase 01: Trazo y Demolición",
    subtitle: "El milímetro que manda sobre todo el proyecto",
    description:
      "Replanteo topográfico con estación total láser Leica. Se trazan los ejes ortogonales y cotas de nivel sobre muros madre. Desmantelamiento selectivo retirando elementos ajenos sin vibraciones que comprometan la estructura portante.",
    humanSummary:
      "Retiramos todo lo viejo con cuidado quirúrgico sin dañar la estructura ni generar polvo descontrolado hacia los vecinos.",
    crafts: ["Topógrafo Certificado", "Director de Obra Vanden", "Cuadrilla de Demolición Selectiva"],
    metrics: {
      crewCount: 8,
      inspectionPassRate: "100%",
      toleranceChecked: "± 1.0 mm en replanteo de ejes principales",
    },
    checklist: [
      "Comprobación de plomos y escuadras en paramentos existentes",
      "Corte perimetral con disco de diamante para evitar desgarros en colindancias",
      "Mapeo con georradar de ductería oculta en losas y muros estructurales",
      "Protección de carpinterías y elementos catalogados a conservar",
    ],
    image:
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: "Día 16 - 38",
    title: "Estructura Pesada, Colados & MEP Oculto",
    phase: "Fase 02: Infraestructura e Instalaciones",
    subtitle: "Las tripas invisibles que garantizan el confort de por vida",
    description:
      "Armado de bastidores estructurales y colocación de fontanería en tubería de cobre rígido y polietileno reticulado PEX-a con uniones por prensado radial. Instalación de conduits eléctricos galvanizados y preinstalación de clima por conductos ocultos.",
    humanSummary:
      "Tuberías y cables de por vida: cero goteras, cero riesgos de cortocircuito y aislante para no oír ruidos ajenos.",
    crafts: ["Maestro Plomero Certificado", "Técnico en Domótica KNX", "Cuadrilla de Concreto Estructural"],
    metrics: {
      crewCount: 14,
      inspectionPassRate: "99.2%",
      toleranceChecked: "Prueba hidrostática a 12 bar durante 48 horas continuas",
    },
    checklist: [
      "Prueba de presión y estanqueidad hidrostática certificada por DRO",
      "Instalación de lana de roca 50 mm / 70 kg/m³ para aislamiento termoacústico",
      "Tendido de cable estructurado blindado Cat 6A y bus KNX en canaletas independientes",
      "Colado de cadenas y dinteles con vibrado controlado para evitar burbujas",
    ],
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: "Día 39 - 65",
    title: "Sustratos Calibrados & Albañilería Fina",
    phase: "Fase 03: Revestimientos y Planimetría",
    subtitle: "La superficie plana donde la luz se desliza sin sombras parásitas",
    description:
      "Ejecución de regatas perimetrales negativas de 15x15 mm (shadowline reveals) en encuentros de piso y techo. Aplicación de yesos proyectados y bases minerales niveladoras con tolerancia cero previa a revestimientos de autor.",
    humanSummary:
      "Paredes completamente derechas. La luz del sol resbala suave sin revelar ondulaciones ni sombras chuecas.",
    crafts: ["Maestro Yesero Tradicional", "Oficial Calista", "Supervisor de Calidad de Juntas"],
    metrics: {
      crewCount: 10,
      inspectionPassRate: "98.8%",
      toleranceChecked: "Máximo 1.0 mm de desviación en 3.00 m de regla",
    },
    checklist: [
      "Instalación de perfiles de aluminio para junta de sombra en bases de muros",
      "Amasado manual de morteros de cal con reposo en artesa",
      "Nivelación con láser autonivelante en cotas de piso terminado (N.P.T.)",
      "Sellado perimetral contra paso de polvo a carpinterías exteriores",
    ],
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: "Día 66 - 82",
    title: "Montaje de Ebanistería, Mármoles & Herrajes",
    phase: "Fase 04: Carpintería de Autor y Piedras",
    subtitle: "Piezas que encajan como relojería suiza",
    description:
      "Llegada al sitio de los módulos de nogal y roble previamente fabricados y ensamblados en seco en taller. Colocación de piezas de mármol y travertino cortadas con chorro de agua e instalación de puertas pivotantes enrasadas con cierres magnéticos.",
    humanSummary:
      "Llegan los muebles a medida y la madera de nogal fabricada en nuestro taller; puertas que cierran en absoluto silencio.",
    crafts: ["Maestros Ebanistas de Taller", "Marmolistas Especializados", "Herreros de Precisión"],
    metrics: {
      crewCount: 12,
      inspectionPassRate: "99.6%",
      toleranceChecked: "Holgura perimetral en puertas constante de 2.5 mm",
    },
    checklist: [
      "Comprobación de higrometría de maderas in situ (<9% humedad relativa)",
      "Ajuste milimétrico de bisagras pivotantes ocultas FritsJurgens",
      "Sellado de juntas en piedra con resina epoxi al tono exacto del mineral",
      "Limpieza de sustratos con aire comprimido deshumidificado",
    ],
    image:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: "Día 83 - 90",
    title: "Calibración Lumínica, Pulido & Entrega Llave en Mano",
    phase: "Fase 05: Puesta a Punto y Entrega",
    subtitle: "El silencio visual: ni un residuo, ni un destello no planeado",
    description:
      "Programación de escenas lumínicas en el sistema domótico según la temperatura de color natural a lo largo del día. Limpieza profunda al vapor de poros minerales, entrega del Dossier Técnico de Mantenimiento y llaves físicas talladas en latón.",
    humanSummary:
      "Limpieza de grado quirúrgico, luces programadas a la perfección y entrega de llaves listas para habitar.",
    crafts: ["Ingeniero Luminotécnico", "Equipo de Limpieza Quirúrgica de Obra", "Socio Director Vanden"],
    metrics: {
      crewCount: 6,
      inspectionPassRate: "100%",
      toleranceChecked: "Auditoría de 240 puntos de control completada y firmada",
    },
    checklist: [
      "Calibración fotométrica de luminarias LED con luxómetro calibrado",
      "Pintura de retoque final con iluminación rasante a 15° para detectar microimperfecciones",
      "Deshumidificación de ambientes y recirculación de aire filtrado HEPA",
      "Entrega de bitácora foliada, certificados de garantía y planos As-Built",
    ],
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
  },
];

export const CRAFTS_MATRIX: CraftProfile[] = [
  {
    title: "Maestro Cantero & Marmolista",
    trade: "Corte milimétrico en húmedo y apomazado de piedra natural",
    leadTime: "3 semanas de preparación en cantera",
    guild: "Gremio de Artesanos de la Piedra",
    responsibilities: "Selección de bloques en banco virgen, corte a inglete 45° con máquina CNC de 5 ejes y pulido manual con fieltro y sales minerales.",
    humanRole: "Hace que cada losa de mármol encaje sin orillas filosas ni uniones chuecas.",
    precisionTool: "Láser cruzado Leica + pulidora de agua",
    activeCount: 4,
  },
  {
    title: "Ebanista Proyectista de Taller",
    trade: "Carpintería arquitectónica y listonados acústicos sin tornillería visible",
    leadTime: "4 semanas de curado y ensamblado previo en taller",
    guild: "Atelier de Ebanistería Fina Vanden",
    responsibilities: "Cotejo continuo de vetas en nogal y roble, curvado de maderas al vapor, mecanizado de juntas en cola de milano y aplicación de ceras vegetales.",
    humanRole: "Crea armarios y lambrines con vetas simétricas y puertas que cierran suavemente.",
    precisionTool: "Cepillo japonés Kanna + fresadora micrométrica",
    activeCount: 6,
  },
  {
    title: "Maestro Estucador de Cal & Microcemento",
    trade: "Tendido de minerales continuos y planchado a fuego",
    leadTime: "In situ continuo durante 12 jornadas",
    guild: "Maestros Artesanos de Morteros",
    responsibilities: "Amasado en artesa de cal apagada añeja, extendido en manos cruzadas de 0.8 mm y quemado superficial con llana suiza de bordes redondeados.",
    humanRole: "Aplica las paredes sedosas que regulan la humedad y se limpian con agua.",
    precisionTool: "Llanas de acero al cromo Pavan",
    activeCount: 3,
  },
  {
    title: "Ingeniero Domótico & Automatización",
    trade: "Programación de protocolos KNX, DALI-2 y climatización integrada",
    leadTime: "2 semanas de gabinete + 3 días de puesta en marcha",
    guild: "Certificación KNX Advanced Partner",
    responsibilities: "Diseño de topología de bus de control, integración de climatización oculta y calibración de curvas circadianas de iluminación.",
    humanRole: "Configura la casa para que con un botón se atenúen las luces y se ajuste la temperatura ideal.",
    precisionTool: "Analizador de bus Fluke + sensor Minolta",
    activeCount: 2,
  },
  {
    title: "Director Residente de Obra (DRO)",
    trade: "Supervisión técnica continua de cotas, tolerancias y seguridad",
    leadTime: "Permanente in situ durante los 90 días",
    guild: "Dirección Técnica Vanden",
    responsibilities: "Control diario de bitácora oficial, verificación de pruebas de resistencia de materiales y firma de aprobación de cada etapa constructiva.",
    humanRole: "Tu representante personal en la obra: audita a cada trabajador para que todo quede idéntico al render.",
    precisionTool: "Nivel óptico digital Topcon",
    activeCount: 2,
  },
];

export const JOINT_DETAILS: JointDetail[] = [
  {
    id: "jd-1",
    title: "Encuentro Piso-Muro sin Zoclo",
    code: "DET-REV-01",
    subtitle: "Regata perimetral negativa de 15 x 15 mm con perfil anodizado negro",
    description:
      "Eliminamos por completo el zócalo tradicional sobrepuesto. El plano de la pared flota a 15 mm sobre el piso de piedra o madera mediante un perfil embutido en forma de 'J'. Esto acentúa la verticalidad del espacio y disimula las microdilataciones perimetrales.",
    humanBenefit:
      "Despídete de los zoclos de madera que acumulan polvo y se golpean con la escoba. La pared flota limpia y moderna.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
    tolerance: "± 0.5 mm en toda la longitud de la estancia",
    principle: "Silencio visual en el plano horizontal",
    specs: [
      "Perfil de aluminio anodizado negro mate serie 6063-T5",
      "Sellador elástico de polímero MS de alta densidad",
      "Canto del suelo apomazado y rectificado a 90°",
    ],
  },
  {
    id: "jd-2",
    title: "Inglete a 45° Rectificado en Mármol y Madera",
    code: "DET-ING-04",
    subtitle: "Corte biselado con canto romo de 0.5 mm para evitar fragilidad",
    description:
      "Las esquinas exteriores no utilizan esquineros de aluminio ni traslapes toscos. Ambas piezas se cortan a 45.2° con resina epoxi al tono y se repasan a mano para lograr un vértice que parece un bloque de piedra o madera maciza monolítica.",
    humanBenefit:
      "Las esquinas parecen talladas de un solo bloque de roca; no hay perfiles de plástico ni uniones toscas.",
    image:
      "https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=800&auto=format&fit=crop",
    tolerance: "± 0.2 mm en la línea de arista",
    principle: "Sensación de masa continua y monolítica",
    specs: [
      "Corte en húmedo con disco de diamante continuo refrigerado",
      "Masilla bicomponente formulada con polvo de la misma cantera",
      "Pulido manual con lijas diamantadas de grano 400 a 3000",
    ],
  },
  {
    id: "jd-3",
    title: "Puerta Pivotante a Paño Totalmente Invisible",
    code: "DET-ACC-07",
    subtitle: "Continuidad del revestimiento de pared sobre la hoja batiente",
    description:
      "La puerta no tiene marco exterior ni molduras vistas. Se instala a ras del muro con bisagras pivotantes ocultas con amortiguación hidráulica integrada en el suelo. El revestimiento (nogal o microcemento) corre ininterrumpido a través de la puerta.",
    humanBenefit:
      "Cuando la puerta está cerrada, nadie sabe que hay una habitación detrás. Es una pared continua.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    tolerance: "Holgura perimetral fija de 2.5 mm",
    principle: "La puerta es un fragmento de muro móvil",
    specs: [
      "Sistema de pivote descentrado FritsJurgens System M+",
      "Estructura interna de aluminio tubular con alma de nido de abeja",
      "Cerradura magnética Bonaiti con pestillo silencioso",
    ],
  },
];

export const STUDIO_METRICS = {
  sqmDelivered: "18,450 m²",
  sqmLabel: "Superficie construida entregada con éxito",
  supervisionHours: "34,200 hrs",
  supervisionLabel: "Supervisión diaria directa por los socios fundadores",
  onTimeRate: "98.7%",
  onTimeLabel: "Obras entregadas puntuales sin sobrecostos",
  warrantyYears: "10 años",
  warrantyLabel: "Garantía total certificada ante notario",
};

export const FAQ_ITEMS = [
  {
    q: "¿Por qué Atelier Vanden insiste en construir la obra y no solo entregar planos?",
    a: "El diseño de alta gama que ves en revistas muere cuando se delega a un constructor ajeno que busca abaratar materiales o no sabe rematar un detalle fino. Cuando el mismo equipo que dibuja la idea coloca el ladrillo, no hay intermediarios ni pretextos: nos hacemos 100% responsables del resultado final.",
  },
  {
    q: "¿Ustedes se encargan de todos los permisos, licencias y trámites con el municipio?",
    a: "Sí, absolutamente de todo. Nuestro departamento legal y DRO propio gestiona manifestaciones de construcción, dictámenes estructurales de protección civil y vistos buenos de patrimonio (INAH/INBAL). El cliente no tiene que formarse en oficinas públicas ni preocuparse por clausuras.",
  },
  {
    q: "¿Cómo garantizan que el presupuesto no se dispare a mitad de camino?",
    a: "Trabajamos con 'Catálogo de Conceptos a Precio Alzado Cerrado'. Antes de comenzar, escaneamos la propiedad con tecnología de radar para anticipar el 99% de los imprevistos. El precio firmado es el precio final entregado.",
  },
  {
    q: "¿Cómo es el protocolo de limpieza y convivencia con vecinos durante la obra?",
    a: "Operamos bajo protocolo de 'Obra Blanca': cerramientos herméticos contra polvo, extractores de aire con filtros, horarios estrictos de trabajo y retiro diario de escombros en camiones cerrados. Cero molestias a tus vecinos.",
  },
  {
    q: "¿Qué garantía tengo una vez que me entregan las llaves?",
    a: "Por contrato firmado, cuentas con 10 años de garantía estructural, 3 años en impermeabilización e instalaciones hidrosanitarias, y 12 meses de servicio de mantenimiento preventivo y ajuste de puertas trimestral sin costo extra.",
  },
];
