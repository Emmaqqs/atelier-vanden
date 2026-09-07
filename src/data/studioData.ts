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
  heroImage: string;
  galleryImages: string[];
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
  guild: string;
  experience: string;
}

export const WALL_FINISHES: WallFinish[] = [
  {
    id: "microcemento",
    name: "Microcemento Mineral Continuo",
    subtitle: "Paredes y pisos fluidos sin juntas de azulejo",
    category: "Revestimiento Mineral",
    description: "Revestimiento polimérico mineral continuo de 3 mm sin boquillas ni ranuras.",
    buyerTitle: "Paredes sedosas, fáciles de limpiar y con máxima luz",
    buyerDescription:
      "Al no tener boquillas ni divisiones como el azulejo, no junta polvo ni suciedad. Con solo pasar un paño húmedo queda impecable y hace que la habitación se sienta el doble de grande y luminosa.",
    buyerBenefit: "100% impermeable: no absorbe manchas de vino, café ni grasa.",
    cleaningEase: "Muy fácil: paño suave y agua tibia",
    recommendedFor: "Sala de estar, muros de acento, baños y cocina",
    colorTone: "#55524e",
    textureImage:
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=1200&auto=format&fit=crop",
    technicalSpecs: {
      composition: "Base cal aérea + cuarzo micronizado + barniz poliuretánico",
      thickness: "3.2 mm en 4 manos cruzadas",
      fireRating: "Euroclase A1 Incombustible",
      acousticCoeff: "Reflectancia lumínica LRV = 42%",
      supplier: "Calicanto Mineral Surfaces Lab",
      colorCode: "NCS S 3502-Y (Ceniza Nórdica)",
    },
    hotspots: [
      {
        id: "mc-1",
        x: 30,
        y: 35,
        title: "Superficie Continua Sellada",
        buyerNote: "Cero acumulación de mugre; la pared se mantiene como nueva por años.",
        techNote: "Sellado hidrofugante con siloxano coloidal. Absorción capilar < 0.02%.",
      },
      {
        id: "mc-2",
        x: 65,
        y: 55,
        title: "Esquinas sin Despostillados",
        buyerNote: "Resiste roces de aspiradoras y muebles sin cuartearse.",
        techNote: "Armado de vértice con cantonera oculta de fibra de carbono.",
      },
    ],
  },
  {
    id: "nogal",
    name: "Lambrín de Nogal Americano",
    subtitle: "Listonado de madera noble con veta continua",
    category: "Ebanistería Fina",
    description: "Panelado acústico de nogal americano seleccionado con cámara de aire despresurizada.",
    buyerTitle: "Calidez de madera natural que silencia el eco de tu casa",
    buyerDescription:
      "La madera noble aporta una atmósfera acogedora incomparable. Es ideal para la pared donde va la televisión o el cabecero de tu cama, porque absorbe el eco y crea un ambiente silencioso y relajante.",
    buyerBenefit: "Acabado mate que no refleja reflejos molestos de pantallas.",
    cleaningEase: "Mantenimiento cero: solo retirar polvo con plumero",
    recommendedFor: "Muro de TV en sala, cabecero de recámara y estudio",
    colorTone: "#3b281b",
    textureImage:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=1200&auto=format&fit=crop",
    technicalSpecs: {
      composition: "Nogal negro americano seleccionado (Juglans nigra)",
      thickness: "22 mm tablero macizo + 35 mm cámara",
      fireRating: "B-s1,d0 con barniz ignífugo",
      acousticCoeff: "Coeficiente de absorción acústica NRC = 0.85",
      supplier: "Atelier de Ebanistería Vanden",
      colorCode: "Tinte orgánico nuez moscada / Cera vegetal carnauba",
    },
    hotspots: [
      {
        id: "ng-1",
        x: 32,
        y: 28,
        title: "Veta Continua Simétrica",
        buyerNote: "El dibujo de la madera fluye de manera armónica en toda tu estancia.",
        techNote: "Cotejo de veta en libro abierto (Bookmatch) con simetría radial 1:1.",
      },
      {
        id: "ng-2",
        x: 60,
        y: 65,
        title: "Fijación Invisible",
        buyerNote: "Ni un solo clavo o tornillo a la vista; acabado de lujo puro.",
        techNote: "Herraje de clip en cola de milano de aluminio extruido oculto.",
      },
    ],
  },
  {
    id: "cal",
    name: "Estuco a la Cal Apagada Tradicional",
    subtitle: "Muros transpirables de acabado pergamino satinado",
    category: "Revoque Mineral Natural",
    description: "Mortero de cal grasa apagada con polvo de mármol planchado a mano.",
    buyerTitle: "Paredes que respiran y purifican el aire de tu recámara",
    buyerDescription:
      "Es una técnica artesanal ecológica libre de químicos plásticos. Regula de forma natural la humedad de tu departamento, previniendo hongos y malos olores. Al tacto se siente suave como piel de durazno.",
    buyerBenefit: "Antialérgico y bactericida natural por su pH mineral.",
    cleaningEase: "Antiestático: repele el polvo por naturaleza",
    recommendedFor: "Recámaras, comedores y áreas de meditación",
    colorTone: "#d8d3c5",
    textureImage:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
    technicalSpecs: {
      composition: "Cal grasa apagada 180 días + carbonato cálcico fino",
      thickness: "4.0 mm en 3 capas progresivas",
      fireRating: "Euroclase A1 Incombustible",
      acousticCoeff: "Permeabilidad al vapor de agua µ = 10",
      supplier: "Cooperativa Mineral Andaluza",
      colorCode: "Blanco pergamino travertino",
    },
    hotspots: [
      {
        id: "cl-1",
        x: 35,
        y: 45,
        title: "Regulación de Humedad",
        buyerNote: "Tu recámara se mantiene fresca en verano y tibia en invierno.",
        techNote: "Estructura microporosa abierta para transpirabilidad biológica.",
      },
      {
        id: "cl-2",
        x: 65,
        y: 40,
        title: "Planchado a Mano",
        buyerNote: "Suave brillo sedoso que difumina la luz del sol con elegancia.",
        techNote: "Saponificación con jabón potásico y bruñido a fuego con cera.",
      },
    ],
  },
  {
    id: "concreto",
    name: "Concreto Arquitectónico Pulido",
    subtitle: "Placas murales sobrias de estética contemporánea",
    category: "Revestimiento Contemporáneo",
    description: "Paneles murales aligerados con textura de hormigón arquitectónico suave.",
    buyerTitle: "Estilo contemporáneo moderno que destaca tus cuadros",
    buyerDescription:
      "Crea un fondo neutro y sofisticado tipo galería de arte. Es perfecto para salas modernas porque hace que los sofás de lino claro y los cuadros llamen la atención inmediatamente.",
    buyerBenefit: "Material ultra resistente que no se raya con el uso diario.",
    cleaningEase: "Se limpia pasando un trapo seco o ligeramente húmedo",
    recommendedFor: "Salas de arte, muros de vestíbulo y estudios",
    colorTone: "#5a5b5d",
    textureImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
    macroImage:
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop",
    technicalSpecs: {
      composition: "Mortero cementicio aligerado sobre panel de soporte",
      thickness: "12 mm espesor total montado",
      fireRating: "A1 Incombustible",
      acousticCoeff: "Densidad seca 1,200 kg/m³",
      supplier: "Vanden Surfaces",
      colorCode: "Gris basalto mineral neutro",
    },
    hotspots: [
      {
        id: "cc-1",
        x: 40,
        y: 40,
        title: "Perforación Decorativa",
        buyerNote: "Toque icónico de arquitectura moderna de museos.",
        techNote: "Moño decorativo modulado a retícula con tapón de enrase.",
      },
    ],
  },
];

export const BEFORE_AFTER_SPACES: BeforeAfterSpace[] = [
  {
    id: "sala-polanco",
    title: "Sala de Estar Principal",
    roomType: "Sala / Living Room",
    location: "Polanco, CDMX",
    scope: "Diseño Interior, Lambrín & Mobiliario a Medida",
    duration: "10 semanas",
    beforeImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    beforeLabel: "[ANTES: DEPARTAMENTO VACÍO & FRÍO]",
    afterLabel: "[DESPUÉS: SALA CÁLIDA VANDEN]",
    buyerHeading: "De un departamento frío y vacío a una sala acogedora lista para disfrutar",
    techHeading: "Cotejo de estado previo sin amueblar vs. arquitectura interior y ebanistería",
    buyerSummary:
      "Paredes blancas desnudas, piso frío y cables improvisados transformados en un refugio con madera de nogal, sofá curvo de lino marfil y chimenea integrada.",
    techSummary:
      "Sustitución de envolvente por lambrín acústico de nogal, fosa perimetral de iluminación rasante 2700K y zonificación de mobiliario ergonómico.",
    annotations: [
      {
        id: "ann-1",
        x: 25,
        y: 40,
        beforeText: "Pared blanca plana con eco",
        afterText: "Lambrín continuo de nogal con repisas flotantes",
        buyerBenefit: "Llena la habitación de calidez y absorbe el eco molesto.",
        techSpec: "Tablero de nogal 22 mm con fijación oculta y membrana acústica NRC 0.85.",
      },
      {
        id: "ann-2",
        x: 75,
        y: 45,
        beforeText: "Foco de techo que deslumbra",
        afterText: "Luz indirecta oculta y lámpara de autor",
        buyerBenefit: "Iluminación suave y descansada para las noches.",
        techSpec: "Tira LED 2700K CRI>98 oculta en cajillo perimetral de plafón.",
      },
      {
        id: "ann-3",
        x: 50,
        y: 82,
        beforeText: "Piso desnudo y frío",
        afterText: "Tapete de lana virgen y sofá curvo de lino",
        buyerBenefit: "Comodidad total para descansar y recibir amigos.",
        techSpec: "Tapicería en lino belga con tratamiento antimanchas y espuma de alta resiliencia.",
      },
    ],
  },
  {
    id: "cocina-comedor",
    title: "Cocina Abierta & Comedor Social",
    roomType: "Cocina & Comedor",
    location: "Lomas de Chapultepec, CDMX",
    scope: "Remodelación de Cocina, Isla de Cuarcita & Muebles",
    duration: "8 semanas",
    beforeImage:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
    beforeLabel: "[ANTES: COCINA GENÉRICA DESORGANIZADA]",
    afterLabel: "[DESPUÉS: COCINA DE INTERIORISTA CON ISLA]",
    buyerHeading: "Convertir la cocina en el corazón social de tus reuniones",
    techHeading: "Reconfiguración de cocina abierta con isla monolítica y frentes integrados",
    buyerSummary:
      "Muebles viejos y barra estrecha reemplazados por una isla monolítica de cuarcita y gabinetes en roble sin jaladeras donde todo queda oculto y en orden.",
    techSummary:
      "Cubierta de cuarcita Taj Mahal apomazada, herrajes Blum con amortiguación y extracción total, e iluminación focal sobre plano de trabajo.",
    annotations: [
      {
        id: "ann-coc-1",
        x: 35,
        y: 42,
        beforeText: "Muebles con cables y aparatos a la vista",
        afterText: "Armarios empotrados a paño en roble",
        buyerBenefit: "Todo se guarda detrás de puertas limpias; tu cocina se ve ordenada en un segundo.",
        techSpec: "Puertas escamoteables a paño en chapa de roble ahumado con laca mate al agua.",
      },
      {
        id: "ann-coc-2",
        x: 65,
        y: 65,
        beforeText: "Barra angosta con bancos incómodos",
        afterText: "Isla monolítica de cuarcita Taj Mahal",
        buyerBenefit: "Piedra natural indestructible donde puedes cocinar y platicar a gusto.",
        techSpec: "Cuarcita natural apomazada de 3 cm resistente a choque térmico y rayado.",
      },
    ],
  },
  {
    id: "recamara-principal",
    title: "Recámara Principal / Master Suite",
    roomType: "Dormitorio Principal",
    location: "Bosques de las Lomas, CDMX",
    scope: "Suite Serena, Cabecero Corrido & Textiles",
    duration: "6 semanas",
    beforeImage:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    beforeLabel: "[ANTES: RECÁMARA VACÍA & SIN TEXTURA]",
    afterLabel: "[DESPUÉS: SUITE DE DESCANSO VANDEN]",
    buyerHeading: "Un santuario silencioso diseñado para tu descanso profundo",
    techHeading: "Interiorismo de suite con cabecero acústico integrado y luminarias de lectura",
    buyerSummary:
      "Habitación desolada con paredes desnudas transformada en una suite de descanso con cabecero corrido tapizado en lino, lámparas de lectura suaves y cortinas hasta el piso.",
    techSummary:
      "Cabecero estructural tapizado en lino belga ignífugo, mesas de noche suspendidas con carga inductiva y cortinas motorizadas duales.",
    annotations: [
      {
        id: "ann-rec-1",
        x: 40,
        y: 45,
        beforeText: "Pared fría sin respaldo",
        afterText: "Cabecero corrido de pared a pared",
        buyerBenefit: "Respaldo suave y ergonómico para leer en la cama con total comodidad.",
        techSpec: "Estructura de madera acolchada con espuma de alta densidad y tapicería desenfundable.",
      },
      {
        id: "ann-rec-2",
        x: 75,
        y: 55,
        beforeText: "Entrada de luz que despierta antes de tiempo",
        afterText: "Cortinas de lino con riel oculto",
        buyerBenefit: "Descansas sin que el sol te moleste por las mañanas.",
        techSpec: "Cortina doble: visillo traslúcido de lino 100% + forro oscurecedor blackout.",
      },
    ],
  },
];

export const DECOR_OBJECTS: DecorObject[] = [
  {
    id: "obj-lamp",
    name: "Lámpara de Pie en Latón",
    category: "Iluminación",
    dimensions: "155 cm de altura",
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 150,
    description: "Luminaria escultural con pantalla cónica de luz cálida difusa.",
  },
  {
    id: "obj-armchair",
    name: "Sillón Lounge en Lino Marfil",
    category: "Mobiliario",
    dimensions: "85 x 85 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 180,
    description: "Sillón curvo tapizado en lino belga con estructura de madera.",
  },
  {
    id: "obj-art",
    name: "Cuadro Minimalista Texturizado",
    category: "Arte",
    dimensions: "120 x 90 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 170,
    description: "Pintura al óleo sobre lino con relieves minerales en blanco roto.",
  },
  {
    id: "obj-mirror",
    name: "Espejo Orgánico de Pared",
    category: "Espejos",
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
    defaultWidth: 200,
    description: "Repisa de madera maciza para colocar libros de arte y vasijas.",
  },
  {
    id: "obj-plant",
    name: "Ficus en Maceta Cerámica",
    category: "Plantas",
    dimensions: "85 cm de altura",
    imageUrl:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=600&auto=format&fit=crop",
    defaultWidth: 130,
    description: "Vegetación interior en vasija artesanal de barro negro esmaltado.",
  },
];

export const PRESET_ROOMS = [
  {
    id: "living-empty",
    name: "Sala Vacía con Luz Natural",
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

// INTERIOR DESIGN PORTFOLIO WITH MOODBOARDS (NO CIVIL BLUEPRINTS!)
export const INTERIOR_PROJECTS: InteriorProject[] = [
  {
    id: "penthouse-polanco",
    title: "Penthouse Polanco",
    subtitle: "Interiorismo sereno, ebanistería en nogal y lino marfil",
    typology: "Penthouse Residencial",
    location: "Campos Elíseos, Polanco, CDMX",
    area: "420 m²",
    duration: "14 semanas",
    leadDesigner: "Mateo Vanden • Director Creativo",
    heroImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1200&auto=format&fit=crop",
    ],
    buyerStory:
      "Los propietarios querían un refugio donde desconectar del ritmo de la ciudad. Diseñamos toda la carpintería en madera de nogal americano continuo, eliminamos los zoclos para una sensación limpia y creamos un sofá curvo a medida que abraza la chimenea.",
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
    id: "residencia-pedregal",
    title: "Residencia Pedregal",
    subtitle: "Interiorismo mineral, arte contemporáneo y chimenea de travertino",
    typology: "Residencia Unifamiliar",
    location: "Jardines del Pedregal, CDMX",
    area: "650 m²",
    duration: "18 semanas",
    leadDesigner: "Mateo Vanden & Sofía Carrillo",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    ],
    buyerStory:
      "Un interiorismo diseñado para una familia que ama el arte. Se crearon muros iluminados con reflectores de ángulo suave para resaltar las pinturas, muebles bajos que no compiten con las vistas y un comedor para 12 personas con sillas de diseño escandinavo.",
    techOverview:
      "Adecuación de envolvente interior con paneles acústicos disimulados en carpintería fija. Control domótico KNX de escenas lumínicas circadianas.",
    colorPalette: [
      { name: "Piedra Caliza", hex: "#e8e4dc" },
      { name: "Roble Ahumado", hex: "#4a3c31" },
      { name: "Gris Basalto", hex: "#5a5b5d" },
      { name: "Cuero Coñac", hex: "#7a482b" },
    ],
    materialsUsed: [
      "Mármol travertino fiorito apomazado",
      "Panelados de roble natural mate",
      "Lana virgen en tapetes tejidos a mano",
      "Vidrio fluted en canceles divisorios",
    ],
    keyFurniturePieces: [
      { piece: "Mesa de Comedor Monolítica", material: "Roble macizo acabado al aceite", dimension: "3.40 x 1.15 m" },
      { piece: "Aparador Bajo Suspendido", material: "Nogal con herrajes ocultos push", dimension: "2.80 m" },
      { piece: "Sillones Lounge Giratorios", material: "Cuero anilina curtido vegetal", dimension: "85 x 85 cm" },
    ],
  },
  {
    id: "villa-lomas",
    title: "Villa Lomas",
    subtitle: "Cocina abierta de autor, suite principal y calidez táctil",
    typology: "Residencia Contemporánea",
    location: "Lomas de Chapultepec, CDMX",
    area: "520 m²",
    duration: "16 semanas",
    leadDesigner: "Elena Rostand • Interiorista",
    heroImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=1200&auto=format&fit=crop",
    ],
    buyerStory:
      "Remodelamos la cocina y el área social para que los anfitriones pudieran cocinar mientras conviven con sus invitados. La isla de cuarcita es el punto de encuentro natural, combinada con lámparas colgantes de latón que dan una luz dorada y acogedora.",
    techOverview:
      "Diseño de cocina a medida con electrodomésticos empotrados a paño de la marca Gaggenau. Isla autoportante con cajones motorizados y campana de extracción de superficie oculta.",
    colorPalette: [
      { name: "Cuarcita Taj Mahal", hex: "#dfcaa8" },
      { name: "Roble Blanqueado", hex: "#c2b49d" },
      { name: "Yeso Crudo", hex: "#f4f3ef" },
      { name: "Latón Cepillado", hex: "#c5a880" },
    ],
    materialsUsed: [
      "Cuarcita natural Taj Mahal",
      "Madera de encino al hilo",
      "Pinturas minerales ecológicas",
      "Textiles de lino belga en cortinas",
    ],
    keyFurniturePieces: [
      { piece: "Isla de Cocina con Barra", material: "Cuarcita Taj Mahal + Roble", dimension: "3.60 x 1.20 m" },
      { piece: "Lámpara Colgante Escultórica", material: "Tubo de latón cepillado artesanal", dimension: "2.10 m largo" },
      { piece: "Bancos de Barra Tapizados", material: "Estructura de madera + lino antimanchas", dimension: "4 unidades" },
    ],
  },
];

// THE 5-STEP INTERIOR DESIGN & STAGING PROCESS
export const DESIGN_STEPS: DesignStep[] = [
  {
    stepNumber: "01",
    title: "Entrevista & Concepto 3D",
    timeframe: "Semanas 1 - 2",
    buyerHeading: "Nos conocemos y diseñamos el concepto de tu hogar",
    buyerDescription:
      "Visitamos tu departamento, tomamos medidas exactas y platicamos sobre cómo te gusta vivir, qué muebles necesitas y qué colores te hacen sentir en calma. Te presentamos un proyecto 3D hiperrealista para que veas el resultado antes de comenzar.",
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
      "No escogemos nada de catálogo por internet. Traemos a tu espacio o a nuestro showroom muestras reales de madera de nogal con su veta viva, telas de lino y muestras de microcemento aplicado para que sientas la textura con tus propias manos.",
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
    title: "Fabricación a Medida en Taller",
    timeframe: "Semanas 4 - 8",
    buyerHeading: "Nuestros ebanistas fabrican tus muebles a medida",
    buyerDescription:
      "Mientras tú sigues con tu vida diaria sin ruidos en tu casa, en nuestro propio taller de ebanistería fabricamos tus libreros, clósets, lambrines y mesas a la medida exacta de tu departamento. Cero polvo en tu hogar durante esta etapa.",
    techHeading: "Mecanizado CNC, curvado de maderas y confección artesanal",
    techDescription:
      "Fabricación de mobiliario fijo en maderas estufadas (<8% humedad) y tapicería con espumas de alta densidad y plumón.",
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
      "Como todo viene fabricado y medido desde el taller, la instalación en tu departamento es limpia y veloz. Aplicamos los acabados murales, colocamos la iluminación cálida indirecta y montamos los muebles con guantes y protección total de tus pisos.",
    techHeading: "Montaje en seco in-situ y puesta a punto eléctrica",
    techDescription:
      "Fijación de panelados con clips ocultos, regulación de bisagras hidráulicas y conexión de luminarias cálidas a 2700K.",
    image:
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=1200&auto=format&fit=crop",
    deliverables: [
      "Instalación de lambrines y armarios empotrados",
      "Paredes terminadas en microcemento o estuco",
      "Luces indirectas regulables funcionando al 100%",
    ],
  },
  {
    stepNumber: "05",
    title: "Estilismo Final & Entrega Llave en Mano",
    timeframe: "Semana 12",
    buyerHeading: "Tu departamento limpio, amueblado y listo para disfrutar",
    buyerDescription:
      "Colocamos los sofás, tapetes, cortinas de lino, cuadros de arte y plantas. Realizamos una limpieza profunda y te entregamos tu departamento aromatizado, con la luz tenue encendida y listo para que lo disfrutes desde el primer minuto.",
    techHeading: "Auditoría de 120 puntos de calidad y entrega formal",
    techDescription:
      "Calibración de luxes con luxómetro digital, vaporizado de textiles de lino y entrega de póliza de garantía por 5 años.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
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
    trade: "Carpintería arquitectónica y mobiliario a medida",
    buyerRole: "Fabrica tus armarios, libreros y lambrines a la medida exacta sin tornillos visibles.",
    techRole: "Mecanizado de ingletes 45°, encastres en cola de milano y aplicación de ceras vegetales mate.",
    guild: "Atelier de Ebanistería Vanden",
    experience: "Más de 18 años de oficio",
  },
  {
    title: "Maestro Estucador de Minerales",
    trade: "Microcemento continuo y estucos a la cal",
    buyerRole: "Aplica las paredes suaves sin divisiones que hacen que tu departamento se vea amplio y limpio.",
    techRole: "Tendido manual en 4 manos cruzadas de 0.8 mm y sellado con poliuretano bicomponente.",
    guild: "Gremio de Artesanos del Mortero",
    experience: "Más de 15 años de oficio",
  },
  {
    title: "Diseñador de Iluminación Escenográfica",
    trade: "Luminotecnia cálida y confort visual",
    buyerRole: "Asegura que tu departamento tenga una luz cálida y relajante por las noches sin focos molestos.",
    techRole: "Cálculo de niveles de lux, índice de reproducción cromática (CRI>98) y temperatura 2700K.",
    guild: "Consultoría Luminotécnica Vanden",
    experience: "Especialista certificado DALI",
  },
  {
    title: "Tapicero Artesanal & Confección Textil",
    trade: "Sofás a medida, cortinas de lino natural y tapicería",
    buyerRole: "Confecciona sofás increíblemente cómodos y cortinas que caen con elegancia hasta el piso.",
    techRole: "Estructuras de pino estufado, espumas de 35 kg/m³ con plumón de oca y costura al hilo.",
    guild: "Taller Textil Vanden",
    experience: "Más de 20 años de experiencia",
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
  warrantyLabel: "Garantía total en ebanistería y acabados",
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
