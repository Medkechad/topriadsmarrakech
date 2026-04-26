import type {
  BlogPostSeed,
  ExperienceSeed,
  NeighbourhoodSeed,
  ReviewSeed,
  RiadSeed,
  RoomSeed,
} from './types';

/**
 * Single source of truth for content shown on the public site. Mirrors the
 * data created by `prisma/seed.ts`. The repository layer (`repository.ts`)
 * exposes locale-aware projections of these structures to pages.
 */

const STOCK = {
  riadCourtyard1:
    'https://images.unsplash.com/photo-1539020140153-e479b8c5b1bf?w=1600&q=80',
  riadCourtyard2:
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600&q=80',
  riadCourtyard3:
    'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=1600&q=80',
  room1: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80',
  room2: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1600&q=80',
  room3: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600&q=80',
  room4: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1600&q=80',
  room5: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&q=80',
  pool: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&q=80',
  medina: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=1600&q=80',
  palmeraie: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1600&q=80',
  mouassine: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=1600&q=80',
  babdoukkala: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=1600&q=80',
  hammam: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&q=80',
  tour: 'https://images.unsplash.com/photo-1539020140153-e479b8c5b1bf?w=1600&q=80',
  transfer: 'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1600&q=80',
} as const;

/* ============================================================
 * Neighbourhoods
 * ============================================================ */

export const neighbourhoods: NeighbourhoodSeed[] = [
  {
    slug: 'medina',
    name: { fr: 'Médina', en: 'Medina', ar: 'المدينة القديمة', es: 'Medina' },
    description: {
      fr: "Le cœur historique de Marrakech, classé au patrimoine mondial de l'UNESCO. Un labyrinthe de ruelles, de souks et de places animées, à quelques pas seulement de la célèbre Jemaa el-Fna.",
      en: "Marrakech's historic heart, a UNESCO World Heritage site. A maze of alleys, souks and bustling squares, just steps away from the legendary Jemaa el-Fna.",
      ar: 'القلب التاريخي لمدينة مراكش المصنف ضمن التراث العالمي لليونسكو. متاهة من الأزقة والأسواق والساحات النابضة بالحياة، على بُعد خطوات من ساحة جامع الفنا الشهيرة.',
      es: 'El corazón histórico de Marrakech, declarado Patrimonio de la Humanidad por la UNESCO. Un laberinto de callejones, zocos y plazas animadas, a pasos de la legendaria Jemaa el-Fna.',
    },
    seoTitle: {
      fr: 'Riads dans la Médina de Marrakech — Top Riads Marrakech',
      en: 'Riads in the Medina of Marrakech — Top Riads Marrakech',
      ar: 'رياضات في مدينة مراكش القديمة — توب رياض مراكش',
      es: 'Riads en la Medina de Marrakech — Top Riads Marrakech',
    },
    seoDescription: {
      fr: 'Séjournez au cœur de la Médina de Marrakech dans un riad authentique géré professionnellement. Réservation directe, hôte réactif.',
      en: 'Stay in the heart of the Marrakech Medina in an authentic riad, professionally managed. Direct booking, responsive host.',
      ar: 'إقامة في قلب المدينة العتيقة في مراكش داخل رياض أصيل بإدارة احترافية. حجز مباشر واستجابة فورية.',
      es: 'Aloje en el corazón de la Medina de Marrakech en un riad auténtico, gestionado profesionalmente. Reserva directa, anfitrión receptivo.',
    },
    lat: 31.6295,
    lng: -7.9811,
    heroImage: STOCK.medina,
  },
  {
    slug: 'mouassine',
    name: { fr: 'Mouassine', en: 'Mouassine', ar: 'موّاسين', es: 'Mouassine' },
    description: {
      fr: "Quartier raffiné de la Médina, célèbre pour sa mosquée du XVIᵉ siècle, ses fondouks restaurés et ses boutiques d'artisans. Une atmosphère plus calme que Jemaa el-Fna, à 10 minutes à pied.",
      en: 'A refined Medina quarter, famous for its 16th-century mosque, restored fondouks and artisan shops. A quieter atmosphere than Jemaa el-Fna, just 10 minutes on foot.',
      ar: 'حي راقٍ من المدينة القديمة، يشتهر بمسجده الذي يعود إلى القرن السادس عشر وفنادقه التقليدية المرممة ومحلات الحرفيين فيه. أجواء أكثر هدوءاً من ساحة جامع الفنا، على بُعد عشر دقائق سيراً على الأقدام.',
      es: 'Un barrio refinado de la Medina, famoso por su mezquita del siglo XVI, sus fondouks restaurados y sus tiendas de artesanos. Una atmósfera más tranquila que Jemaa el-Fna, a 10 minutos a pie.',
    },
    seoTitle: {
      fr: 'Riads à Mouassine, Marrakech — Top Riads Marrakech',
      en: 'Riads in Mouassine, Marrakech — Top Riads Marrakech',
      ar: 'رياضات في موّاسين، مراكش — توب رياض مراكش',
      es: 'Riads en Mouassine, Marrakech — Top Riads Marrakech',
    },
    seoDescription: {
      fr: 'Découvrez nos riads dans le quartier élégant de Mouassine. Architecture authentique, calme et raffinement à 10 minutes de Jemaa el-Fna.',
      en: 'Discover our riads in the elegant Mouassine quarter. Authentic architecture, peace and refinement, 10 minutes from Jemaa el-Fna.',
      ar: 'اكتشف رياضاتنا في حي موّاسين الأنيق. عمارة أصيلة، هدوء ورُقي على بُعد عشر دقائق من ساحة جامع الفنا.',
      es: 'Descubra nuestros riads en el elegante barrio de Mouassine. Arquitectura auténtica, calma y refinamiento a 10 minutos de Jemaa el-Fna.',
    },
    lat: 31.6311,
    lng: -7.9879,
    heroImage: STOCK.mouassine,
  },
  {
    slug: 'bab-doukkala',
    name: { fr: 'Bab Doukkala', en: 'Bab Doukkala', ar: 'باب دكالة', es: 'Bab Doukkala' },
    description: {
      fr: "Porte nord-ouest de la Médina, marché animé et authentique, idéal pour qui veut vivre Marrakech comme un local. Accès facile en taxi et proximité immédiate de Guéliz.",
      en: 'The north-western gate of the Medina, a lively authentic market, perfect for travellers who want to experience Marrakech like a local. Easy taxi access and immediate proximity to Guéliz.',
      ar: 'البوابة الشمالية الغربية للمدينة العتيقة، سوق نابض بالحياة وأصيل، مثالي لمن يرغب في عيش مراكش كأحد سكانها. سهولة الوصول بسيارة الأجرة وقربٌ مباشر من حي جيليز.',
      es: 'La puerta noroeste de la Medina, un mercado animado y auténtico, ideal para los viajeros que quieren vivir Marrakech como un local. Fácil acceso en taxi y proximidad inmediata a Guéliz.',
    },
    seoTitle: {
      fr: 'Riads à Bab Doukkala, Marrakech — Top Riads Marrakech',
      en: 'Riads in Bab Doukkala, Marrakech — Top Riads Marrakech',
      ar: 'رياضات في باب دكالة، مراكش — توب رياض مراكش',
      es: 'Riads en Bab Doukkala, Marrakech — Top Riads Marrakech',
    },
    seoDescription: {
      fr: 'Réservez un riad à Bab Doukkala — accès facile, marché authentique, à 5 minutes de Jemaa el-Fna et de Guéliz.',
      en: 'Book a riad in Bab Doukkala — easy access, authentic market, 5 minutes from Jemaa el-Fna and Guéliz.',
      ar: 'احجز رياضاً في باب دكالة — سهولة الوصول، سوق أصيل، على بُعد خمس دقائق من ساحة جامع الفنا وجيليز.',
      es: 'Reserve un riad en Bab Doukkala — fácil acceso, mercado auténtico, a 5 minutos de Jemaa el-Fna y Guéliz.',
    },
    lat: 31.6357,
    lng: -7.9974,
    heroImage: STOCK.babdoukkala,
  },
  {
    slug: 'palmeraie',
    name: { fr: 'Palmeraie', en: 'Palmeraie', ar: 'النخيل', es: 'Palmeraie' },
    description: {
      fr: "Oasis de palmiers à 10 km du centre, idéale pour qui cherche calme, piscines et grands espaces. Parfaite pour les familles et les séjours détente, à 20 minutes de la Médina en taxi.",
      en: 'A palm oasis 10 km from the centre, ideal for travellers seeking calm, pools and open spaces. Perfect for families and relaxation, 20 minutes from the Medina by taxi.',
      ar: 'واحة من النخيل تبعد عشرة كيلومترات عن وسط المدينة، مثالية لمن يبحث عن الهدوء والمسابح والفضاءات الواسعة. ملائمة للعائلات والإقامات الاسترخائية، على بُعد عشرين دقيقة من المدينة العتيقة بسيارة أجرة.',
      es: 'Un oasis de palmeras a 10 km del centro, ideal para quienes buscan calma, piscinas y grandes espacios. Perfecto para familias y estancias relajantes, a 20 minutos de la Medina en taxi.',
    },
    seoTitle: {
      fr: 'Riads et villas à la Palmeraie de Marrakech — Top Riads Marrakech',
      en: 'Riads and villas in the Palmeraie of Marrakech — Top Riads Marrakech',
      ar: 'رياضات وفيلات في نخيل مراكش — توب رياض مراكش',
      es: 'Riads y villas en la Palmeraie de Marrakech — Top Riads Marrakech',
    },
    seoDescription: {
      fr: 'Détendez-vous dans nos riads de la Palmeraie de Marrakech. Piscines, palmiers, espace — à 20 minutes du centre.',
      en: 'Relax in our riads in the Palmeraie of Marrakech. Pools, palm trees, space — 20 minutes from the centre.',
      ar: 'استرخِ في رياضاتنا في نخيل مراكش. مسابح، نخيل، فضاءات واسعة — على بُعد عشرين دقيقة من وسط المدينة.',
      es: 'Relájese en nuestros riads de la Palmeraie de Marrakech. Piscinas, palmeras, espacio — a 20 minutos del centro.',
    },
    lat: 31.6800,
    lng: -7.9500,
    heroImage: STOCK.palmeraie,
  },
];

/* ============================================================
 * Riads
 * ============================================================ */

export const riads: RiadSeed[] = [
  {
    slug: 'riad-jardin-secret',
    ownerId: 'owner-jardin',
    neighbourhoodSlug: 'mouassine',
    address: '12 Derb Sidi Bouloukate, Mouassine, 40000 Marrakech',
    lat: 31.6321,
    lng: -7.9871,
    stars: 4,
    tier: 'full',
    heroImage: STOCK.riadCourtyard1,
    images: [STOCK.riadCourtyard1, STOCK.room1, STOCK.pool],
    amenities: ['pool', 'rooftop_terrace', 'wifi', 'breakfast_included', 'air_conditioning'],
    name: {
      fr: 'Riad Jardin Secret',
      en: 'Riad Jardin Secret',
      ar: 'رياض الحديقة السرية',
      es: 'Riad Jardín Secreto',
    },
    tagline: {
      fr: 'Une oasis cachée au cœur de Mouassine',
      en: 'A hidden oasis in the heart of Mouassine',
      ar: 'واحة خفية في قلب موّاسين',
      es: 'Un oasis escondido en el corazón de Mouassine',
    },
    description: {
      fr: "Riad du XIXᵉ siècle entièrement rénové, dissimulé derrière une porte cloutée du derb Sidi Bouloukate. Trois patios à fontaine, un toit-terrasse avec vue sur l'Atlas, une petite piscine d'eau froide et six chambres climatisées. Petit-déjeuner inclus, équipe francophone et arabophone disponible 24/7.",
      en: 'A 19th-century riad fully renovated, hidden behind a studded door on derb Sidi Bouloukate. Three fountain courtyards, a rooftop terrace with views of the Atlas mountains, a cool plunge pool and six air-conditioned rooms. Breakfast included; French- and Arabic-speaking team on call 24/7.',
      ar: 'رياض من القرن التاسع عشر مُجدَّد بالكامل، مخفي خلف باب مرصع بالمسامير في درب سيدي بولكات. ثلاث أفنية ذات نوافير، سطح بإطلالة على جبال الأطلس، مسبح صغير بمياه باردة وست غرف مكيفة. الفطور مشمول، فريق يتحدث الفرنسية والعربية متاح على مدار الساعة.',
      es: 'Riad del siglo XIX completamente renovado, escondido tras una puerta tachonada del derb Sidi Bouloukate. Tres patios con fuente, una terraza con vistas al Atlas, una pequeña piscina de agua fría y seis habitaciones con aire acondicionado. Desayuno incluido; equipo francófono y arabófono disponible 24/7.',
    },
  },
  {
    slug: 'riad-atlas',
    ownerId: 'owner-atlas',
    neighbourhoodSlug: 'medina',
    address: '45 Derb el Cadi, Medina, 40000 Marrakech',
    lat: 31.6280,
    lng: -7.9805,
    stars: 5,
    tier: 'premium',
    heroImage: STOCK.riadCourtyard2,
    images: [STOCK.riadCourtyard2, STOCK.room2, STOCK.room3],
    amenities: [
      'rooftop_terrace',
      'wifi',
      'breakfast_included',
      'air_conditioning',
      'hammam',
      'concierge',
    ],
    name: { fr: 'Riad Atlas', en: 'Riad Atlas', ar: 'رياض أطلس', es: 'Riad Atlas' },
    tagline: {
      fr: "À deux pas de Jemaa el-Fna, le luxe d'un riad authentique",
      en: 'Steps from Jemaa el-Fna — the luxury of an authentic riad',
      ar: 'على بعد خطوات من جامع الفنا، رفاهية رياض أصيل',
      es: 'A pasos de Jemaa el-Fna, el lujo de un riad auténtico',
    },
    description: {
      fr: "À 4 minutes à pied de la place Jemaa el-Fna, ce riad cinq étoiles allie zellige traditionnel et confort contemporain. Quatre suites spacieuses, hammam privé, restaurant gastronomique sur le toit-terrasse et service de conciergerie 24/7. Idéal pour un séjour romantique ou un voyage d'exception.",
      en: 'Just 4 minutes on foot from Jemaa el-Fna, this five-star riad blends traditional zellige with contemporary comfort. Four spacious suites, a private hammam, a fine-dining rooftop restaurant and 24/7 concierge service. Ideal for romantic getaways or a once-in-a-lifetime trip.',
      ar: 'على بُعد أربع دقائق سيراً على الأقدام من ساحة جامع الفنا، يجمع هذا الرياض الفاخر من فئة الخمس نجوم بين الزليج التقليدي والراحة العصرية. أربع أجنحة فسيحة، حمّام خاص، مطعم راقٍ على السطح وخدمة كونسيرج على مدار الساعة. مثالي للإقامات الرومانسية والرحلات الاستثنائية.',
      es: 'A solo 4 minutos a pie de Jemaa el-Fna, este riad de cinco estrellas combina el zellige tradicional con la comodidad contemporánea. Cuatro suites amplias, hammam privado, restaurante gastronómico en la terraza y conserjería 24/7. Ideal para escapadas románticas o un viaje excepcional.',
    },
  },
  {
    slug: 'riad-palmeraie',
    ownerId: 'owner-palmeraie',
    neighbourhoodSlug: 'palmeraie',
    address: 'Route de Fès, Km 8, Palmeraie, 40000 Marrakech',
    lat: 31.6810,
    lng: -7.9420,
    stars: 4,
    tier: 'full',
    heroImage: STOCK.pool,
    images: [STOCK.pool, STOCK.riadCourtyard3, STOCK.room4, STOCK.room5],
    amenities: [
      'pool',
      'garden',
      'wifi',
      'breakfast_included',
      'air_conditioning',
      'parking',
      'family_friendly',
    ],
    name: {
      fr: 'Riad Palmeraie',
      en: 'Riad Palmeraie',
      ar: 'رياض النخيل',
      es: 'Riad Palmeraie',
    },
    tagline: {
      fr: 'Détente, palmiers et grande piscine à 20 min du centre',
      en: 'Relax, palm trees and a large pool — 20 min from the centre',
      ar: 'استرخاء، نخيل ومسبح كبير على بُعد 20 دقيقة من المدينة',
      es: 'Relax, palmeras y gran piscina a 20 min del centro',
    },
    description: {
      fr: "À 20 minutes en taxi de la Médina, ce grand riad de la Palmeraie offre 5 chambres autour d'un jardin de palmiers et d'une piscine de 12 mètres. Idéal pour familles et groupes d'amis souhaitant calme et grand espace. Parking privé, transferts aéroport possibles, petit-déjeuner servi au bord de la piscine.",
      en: 'A 20-minute taxi ride from the Medina, this large Palmeraie riad offers 5 rooms around a palm garden and a 12-metre pool. Ideal for families and groups of friends seeking calm and space. Private parking, airport transfers available, breakfast served by the pool.',
      ar: 'على بُعد عشرين دقيقة بسيارة أجرة من المدينة العتيقة، يضم هذا الرياض الكبير في النخيل خمس غرف حول حديقة من النخيل ومسبح بطول 12 متراً. مثالي للعائلات ومجموعات الأصدقاء الباحثين عن الهدوء والفضاءات الواسعة. مواقف سيارات خاصة، إمكانية تنظيم نقل من المطار، وفطور يُقدَّم بجانب المسبح.',
      es: 'A 20 minutos en taxi de la Medina, este gran riad de la Palmeraie ofrece 5 habitaciones alrededor de un jardín de palmeras y una piscina de 12 metros. Ideal para familias y grupos de amigos que buscan calma y espacio. Parking privado, traslados al aeropuerto disponibles, desayuno servido junto a la piscina.',
    },
  },
];

/* ============================================================
 * Rooms
 * ============================================================ */

export const rooms: RoomSeed[] = [
  {
    slug: 'jardin-secret-suite-jasmin',
    riadSlug: 'riad-jardin-secret',
    name: {
      fr: 'Suite Jasmin',
      en: 'Jasmin Suite',
      ar: 'جناح الياسمين',
      es: 'Suite Jazmín',
    },
    description: {
      fr: "Suite de 32 m² au premier étage, lit king-size, salle de bain en tadelakt, vue sur le patio principal. Couples et voyages d'anniversaire.",
      en: 'A 32 m² first-floor suite, king-size bed, tadelakt bathroom, overlooking the main patio. Couples and anniversary stays.',
      ar: 'جناح بمساحة 32 متراً مربعاً في الطابق الأول، سرير كينغ، حمام مكسي بالتادلاكت، يطل على الفناء الرئيسي. مثالي للأزواج وذكرى الذكرى السنوية.',
      es: 'Suite de 32 m² en la primera planta, cama king-size, baño de tadelakt, con vista al patio principal. Para parejas y aniversarios.',
    },
    basePricePerNight: 95,
    capacity: 2,
    bedConfiguration: 'King',
    sizeSqm: 32,
    amenities: [
      'wifi',
      'air_conditioning',
      'private_bathroom',
      'breakfast_included',
      'safe',
      'patio_view',
    ],
    images: [STOCK.room1, STOCK.riadCourtyard1],
  },
  {
    slug: 'jardin-secret-chambre-rose',
    riadSlug: 'riad-jardin-secret',
    name: {
      fr: 'Chambre Rose',
      en: 'Rose Room',
      ar: 'غرفة الورد',
      es: 'Habitación Rosa',
    },
    description: {
      fr: 'Chambre cosy de 22 m², décorée dans des teintes terracotta. Idéale pour un voyageur seul ou un court séjour à deux.',
      en: 'A cosy 22 m² room decorated in terracotta tones. Ideal for solo travellers or a short couples stay.',
      ar: 'غرفة دافئة بمساحة 22 متراً مربعاً بألوان التراكوتا. مثالية للمسافر الفردي أو لإقامة قصيرة لشخصين.',
      es: 'Habitación acogedora de 22 m², decorada en tonos terracota. Ideal para viajeros solos o una estancia corta en pareja.',
    },
    basePricePerNight: 75,
    capacity: 2,
    bedConfiguration: 'Queen',
    sizeSqm: 22,
    amenities: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included'],
    images: [STOCK.room2],
  },
  {
    slug: 'jardin-secret-suite-menthe',
    riadSlug: 'riad-jardin-secret',
    name: { fr: 'Suite Menthe', en: 'Mint Suite', ar: 'جناح النعناع', es: 'Suite Menta' },
    description: {
      fr: 'Grande suite familiale de 38 m² avec un coin salon et lit gigogne pour un enfant. Vue partielle sur la piscine.',
      en: 'Large family suite of 38 m² with a sitting area and a trundle bed for one child. Partial pool view.',
      ar: 'جناح عائلي كبير بمساحة 38 متراً مربعاً مع ركن جلوس وسرير منزلق لطفل واحد. إطلالة جزئية على المسبح.',
      es: 'Gran suite familiar de 38 m² con zona de estar y cama nido para un niño. Vista parcial a la piscina.',
    },
    basePricePerNight: 110,
    capacity: 3,
    bedConfiguration: 'King + 1 single',
    sizeSqm: 38,
    amenities: [
      'wifi',
      'air_conditioning',
      'private_bathroom',
      'breakfast_included',
      'family_friendly',
      'pool_view',
    ],
    images: [STOCK.room3],
  },
  {
    slug: 'atlas-suite-royale',
    riadSlug: 'riad-atlas',
    name: { fr: 'Suite Royale', en: 'Royal Suite', ar: 'الجناح الملكي', es: 'Suite Real' },
    description: {
      fr: 'Suite signature de 45 m² avec cheminée, baignoire en marbre, terrasse privée donnant sur la Koutoubia. Petit-déjeuner servi en chambre.',
      en: 'Signature 45 m² suite with fireplace, marble bath and a private terrace overlooking the Koutoubia. Breakfast in-room.',
      ar: 'جناح مميز بمساحة 45 متراً مربعاً يضم مدفأة وحوض استحمام من الرخام وتراساً خاصاً يطل على صومعة الكتبية. الفطور في الغرفة.',
      es: 'Suite emblemática de 45 m² con chimenea, bañera de mármol y terraza privada con vistas a la Koutoubia. Desayuno en la habitación.',
    },
    basePricePerNight: 150,
    capacity: 2,
    bedConfiguration: 'King',
    sizeSqm: 45,
    amenities: [
      'wifi',
      'air_conditioning',
      'private_bathroom',
      'breakfast_included',
      'fireplace',
      'private_terrace',
      'concierge',
      'koutoubia_view',
    ],
    images: [STOCK.room4, STOCK.riadCourtyard2],
  },
  {
    slug: 'atlas-suite-medina',
    riadSlug: 'riad-atlas',
    name: { fr: 'Suite Médina', en: 'Medina Suite', ar: 'جناح المدينة', es: 'Suite Medina' },
    description: {
      fr: "Suite de 36 m² au design contemporain marocain. Salle de bain en tadelakt avec douche à l'italienne, vue sur le patio principal.",
      en: 'A 36 m² contemporary Moroccan-design suite. Tadelakt bathroom with walk-in shower, view over the main patio.',
      ar: 'جناح بمساحة 36 متراً مربعاً بتصميم مغربي معاصر. حمام مكسي بالتادلاكت مع دش مفتوح، يطل على الفناء الرئيسي.',
      es: 'Suite de 36 m² con diseño marroquí contemporáneo. Baño de tadelakt con ducha a ras de suelo, vista al patio principal.',
    },
    basePricePerNight: 130,
    capacity: 2,
    bedConfiguration: 'King',
    sizeSqm: 36,
    amenities: [
      'wifi',
      'air_conditioning',
      'private_bathroom',
      'breakfast_included',
      'patio_view',
      'concierge',
    ],
    images: [STOCK.room2],
  },
  {
    slug: 'palmeraie-chambre-oasis',
    riadSlug: 'riad-palmeraie',
    name: {
      fr: 'Chambre Oasis',
      en: 'Oasis Room',
      ar: 'غرفة الواحة',
      es: 'Habitación Oasis',
    },
    description: {
      fr: 'Chambre double de 24 m² avec terrasse privée donnant sur le jardin de palmiers. Accès direct à la piscine.',
      en: 'A 24 m² double room with a private terrace overlooking the palm garden. Direct access to the pool.',
      ar: 'غرفة مزدوجة بمساحة 24 متراً مربعاً مع تراس خاص يطل على حديقة النخيل. وصول مباشر إلى المسبح.',
      es: 'Habitación doble de 24 m² con terraza privada con vistas al jardín de palmeras. Acceso directo a la piscina.',
    },
    basePricePerNight: 85,
    capacity: 2,
    bedConfiguration: 'Queen',
    sizeSqm: 24,
    amenities: [
      'wifi',
      'air_conditioning',
      'private_bathroom',
      'breakfast_included',
      'pool_access',
      'garden_view',
    ],
    images: [STOCK.room5, STOCK.pool],
  },
  {
    slug: 'palmeraie-suite-famille',
    riadSlug: 'riad-palmeraie',
    name: {
      fr: 'Suite Famille',
      en: 'Family Suite',
      ar: 'جناح العائلة',
      es: 'Suite Familiar',
    },
    description: {
      fr: 'Grande suite familiale de 50 m² : une chambre parentale, un lit gigogne pour deux enfants, kitchenette et terrasse privée.',
      en: "Large 50 m² family suite: parents' bedroom, trundle bed for two children, kitchenette and private terrace.",
      ar: 'جناح عائلي كبير بمساحة 50 متراً مربعاً يشمل غرفة نوم للوالدَين وسريراً منزلقاً لطفلَين ومطبخاً صغيراً وتراساً خاصاً.',
      es: 'Gran suite familiar de 50 m²: dormitorio de padres, cama nido para dos niños, kitchenette y terraza privada.',
    },
    basePricePerNight: 140,
    capacity: 4,
    bedConfiguration: 'King + 2 singles',
    sizeSqm: 50,
    amenities: [
      'wifi',
      'air_conditioning',
      'private_bathroom',
      'breakfast_included',
      'family_friendly',
      'kitchenette',
      'private_terrace',
      'pool_view',
    ],
    images: [STOCK.room4],
  },
  {
    slug: 'palmeraie-chambre-bedouine',
    riadSlug: 'riad-palmeraie',
    name: {
      fr: 'Chambre Bédouine',
      en: 'Bedouin Room',
      ar: 'غرفة بدوية',
      es: 'Habitación Beduina',
    },
    description: {
      fr: 'Chambre double de 20 m² au charme berbère, idéale pour un court séjour en couple ou une halte avant le désert.',
      en: 'A 20 m² double room with a Berber feel, ideal for a short couple stay or a stopover before heading to the desert.',
      ar: 'غرفة مزدوجة بمساحة 20 متراً مربعاً بطابع أمازيغي، مثالية لإقامة قصيرة لشخصين أو محطة قبل الانطلاق نحو الصحراء.',
      es: 'Habitación doble de 20 m² con encanto bereber, ideal para una estancia corta en pareja o como parada antes del desierto.',
    },
    basePricePerNight: 65,
    capacity: 2,
    bedConfiguration: 'Queen',
    sizeSqm: 20,
    amenities: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included'],
    images: [STOCK.room1],
  },
];

/* ============================================================
 * Reviews
 * ============================================================ */

export const reviews: ReviewSeed[] = [
  {
    riadSlug: 'riad-jardin-secret',
    guestName: 'Camille R.',
    rating: 5,
    comment:
      "Séjour magique au Riad Jardin Secret. L'équipe a répondu en 10 minutes à chacun de nos messages WhatsApp, le petit-déjeuner sur le toit-terrasse était sublime. On reviendra.",
    language: 'fr',
    approved: true,
    createdAt: '2025-03-22',
  },
  {
    riadSlug: 'riad-jardin-secret',
    guestName: 'James W.',
    rating: 5,
    comment:
      "Hidden gem in the Mouassine quarter. Pool was a lifesaver in the August heat and the staff arranged a Hammam visit on 30 minutes' notice. Highly recommend.",
    language: 'en',
    approved: true,
    createdAt: '2025-08-14',
  },
  {
    riadSlug: 'riad-atlas',
    guestName: 'Sara M.',
    rating: 5,
    comment:
      'تجربة لا تُنسى في رياض أطلس. الجناح الملكي رائع، الفطور لذيذ جداً والموقع قريب جداً من ساحة جامع الفنا. شكراً للفريق المحترف.',
    language: 'ar',
    approved: true,
    createdAt: '2025-05-08',
  },
  {
    riadSlug: 'riad-atlas',
    guestName: 'Pablo G.',
    rating: 4,
    comment:
      'Riad de muy alta calidad cerca de la Jemaa el-Fna. La única pega: por la noche se oye algo el ruido de la plaza. Por lo demás, todo perfecto.',
    language: 'es',
    approved: true,
    createdAt: '2025-06-02',
  },
  {
    riadSlug: 'riad-palmeraie',
    guestName: 'Famille Dupont',
    rating: 5,
    comment:
      'Parfait pour les enfants : grande piscine, jardin sécurisé, équipe attentionnée. Les transferts aéroport organisés par Top Riads ont été impeccables.',
    language: 'fr',
    approved: true,
    createdAt: '2025-07-19',
  },
];

/* ============================================================
 * Blog posts
 * ============================================================ */

export const blogPosts: BlogPostSeed[] = [
  {
    slug: {
      fr: 'guide-medina-marrakech',
      en: 'marrakech-medina-guide',
      ar: 'دليل-المدينة-القديمة-مراكش',
      es: 'guia-medina-marrakech',
    },
    title: {
      fr: 'Guide complet de la Médina de Marrakech',
      en: 'The complete guide to the Marrakech Medina',
      ar: 'الدليل الشامل لمدينة مراكش العتيقة',
      es: 'Guía completa de la Medina de Marrakech',
    },
    excerpt: {
      fr: "Tout ce qu'il faut savoir avant de séjourner dans la Médina : où dormir, quoi voir, comment se déplacer, et nos conseils d'initiés.",
      en: 'Everything you need to know before staying in the Medina: where to sleep, what to see, how to get around — plus our insider tips.',
      ar: 'كل ما تحتاج معرفته قبل الإقامة في المدينة العتيقة: أين تنام وماذا تشاهد وكيف تتنقل، إضافةً إلى نصائح من خبراء المنطقة.',
      es: 'Todo lo que hay que saber antes de alojarse en la Medina: dónde dormir, qué ver, cómo moverse y nuestros consejos de expertos.',
    },
    body: {
      fr: "## Pourquoi séjourner dans la Médina\n\nLa Médina de Marrakech est l'âme de la ville. Y séjourner, c'est plonger dans un labyrinthe de souks, mosquées et riads centenaires.\n\n## Où dormir\n\nNous gérons trois riads dans la Médina et ses extensions : Riad Jardin Secret à Mouassine, Riad Atlas près de Jemaa el-Fna, et Riad Palmeraie à 20 minutes en taxi pour qui préfère le calme.\n\n## Quoi voir\n\n- Place Jemaa el-Fna\n- Souks Semmarine et des Teinturiers\n- Médersa Ben Youssef\n- Palais Bahia\n\n## Conseils d'initiés\n\nMarchez tôt le matin (avant 10h) pour photographier les souks sans la foule. Dînez sur la terrasse du Riad Atlas pour la vue Koutoubia au coucher du soleil.",
      en: '## Why stay in the Medina\n\nThe Marrakech Medina is the soul of the city. Staying here means diving into a maze of souks, mosques and centuries-old riads.\n\n## Where to sleep\n\nWe operate three riads in the Medina and its extensions: Riad Jardin Secret in Mouassine, Riad Atlas near Jemaa el-Fna, and Riad Palmeraie — a 20-minute taxi ride for those who prefer the quiet.\n\n## What to see\n\n- Jemaa el-Fna\n- Semmarine and Dyers\' souks\n- Ben Youssef Medersa\n- Bahia Palace\n\n## Insider tips\n\nWalk early (before 10am) to photograph the souks crowd-free. Dine on the Riad Atlas rooftop for sunset views of the Koutoubia.',
      ar: '## لماذا تختار الإقامة في المدينة العتيقة\n\nالمدينة العتيقة في مراكش هي روح المدينة. الإقامة فيها تعني الغوص في متاهة من الأسواق والمساجد والرياضات التي يعود تاريخها إلى قرون.\n\n## أين تنام\n\nنُدير ثلاثة رياضات في المدينة العتيقة ومحيطها: رياض الحديقة السرية في موّاسين، ورياض أطلس قرب ساحة جامع الفنا، ورياض النخيل على بُعد عشرين دقيقة بسيارة أجرة لمن يفضّل الهدوء.\n\n## ماذا تشاهد\n\n- ساحة جامع الفنا\n- سوق السمارين وسوق الصبّاغين\n- مدرسة بن يوسف\n- قصر الباهية\n\n## نصائح من الخبراء\n\nتجوّل في الصباح الباكر (قبل العاشرة) لتلتقط صور الأسواق بدون ازدحام. تناول العشاء على سطح رياض أطلس لمشاهدة صومعة الكتبية عند غروب الشمس.',
      es: '## Por qué alojarse en la Medina\n\nLa Medina de Marrakech es el alma de la ciudad. Hospedarse aquí significa sumergirse en un laberinto de zocos, mezquitas y riads centenarios.\n\n## Dónde dormir\n\nGestionamos tres riads en la Medina y sus extensiones: Riad Jardín Secreto en Mouassine, Riad Atlas cerca de Jemaa el-Fna y Riad Palmeraie a 20 minutos en taxi para quien prefiera la calma.\n\n## Qué ver\n\n- Jemaa el-Fna\n- Zocos Semmarine y de los Tintoreros\n- Medersa Ben Youssef\n- Palacio Bahía\n\n## Consejos de expertos\n\nCamine temprano (antes de las 10) para fotografiar los zocos sin gente. Cene en la terraza del Riad Atlas para ver la Koutoubia al atardecer.',
    },
    metaDescription: {
      fr: 'Le guide ultime de la Médina de Marrakech : où dormir, quoi voir, comment se déplacer.',
      en: 'The ultimate guide to the Marrakech Medina: where to sleep, what to see, how to get around.',
      ar: 'الدليل الأمثل لمدينة مراكش العتيقة: أين تنام، ماذا تشاهد، كيف تتنقل.',
      es: 'La guía definitiva de la Medina de Marrakech: dónde dormir, qué ver, cómo moverse.',
    },
    heroImage: STOCK.medina,
    publishedAt: '2025-03-12',
    tags: ['neighbourhood-guide', 'medina', 'tips'],
    category: 'Guides',
    authorName: 'Top Riads Marrakech',
  },
  {
    slug: {
      fr: 'riad-vs-hotel-marrakech',
      en: 'riad-vs-hotel-marrakech',
      ar: 'رياض-أم-فندق-مراكش',
      es: 'riad-vs-hotel-marrakech',
    },
    title: {
      fr: 'Riad ou hôtel à Marrakech : que choisir ?',
      en: 'Riad or hotel in Marrakech: which should you choose?',
      ar: 'رياض أم فندق في مراكش: ماذا تختار؟',
      es: 'Riad u hotel en Marrakech: ¿qué elegir?',
    },
    excerpt: {
      fr: "Les avantages et inconvénients d'un riad par rapport à un hôtel à Marrakech, et comment savoir lequel correspond à votre voyage.",
      en: 'The pros and cons of a riad versus a hotel in Marrakech, and how to choose the right one for your trip.',
      ar: 'مزايا الرياض وعيوبه مقارنةً بالفندق في مراكش، وكيف تختار الأنسب لرحلتك.',
      es: 'Ventajas e inconvenientes de un riad frente a un hotel en Marrakech, y cómo elegir el adecuado para su viaje.',
    },
    body: {
      fr: "## Qu'est-ce qu'un riad ?\n\nUn riad est une maison traditionnelle marocaine organisée autour d'un patio central. Architecture introvertie, fraîcheur naturelle, intimité.\n\n## Riad : pour qui ?\n\nUn riad convient aux voyageurs qui veulent une expérience authentique, intime, avec un service personnalisé. Idéal pour 1 à 4 chambres, séjours de 3 à 7 nuits.\n\n## Hôtel : pour qui ?\n\nUn hôtel international convient mieux aux voyages d'affaires, aux groupes de plus de 10 personnes, ou aux voyageurs qui privilégient des services standardisés (gym, room service permanent).\n\n## Notre recommandation\n\nNous gérons des riads avec un standard de service hôtelier : équipe sur place 24/7, petit-déjeuner inclus, conciergerie. Le meilleur des deux mondes.",
      en: "## What is a riad?\n\nA riad is a traditional Moroccan house built around a central courtyard. Introverted architecture, natural cooling, intimacy.\n\n## Who is a riad for?\n\nRiads suit travellers seeking an authentic, intimate experience with personalised service. Ideal for 1 to 4 rooms, 3- to 7-night stays.\n\n## Who is a hotel for?\n\nInternational hotels are better suited to business trips, groups over 10 people, or travellers who prefer standardised services (gym, 24-hour room service).\n\n## Our take\n\nWe operate riads with hotel-grade service: on-site team 24/7, breakfast included, concierge. The best of both worlds.",
      ar: '## ما هو الرياض؟\n\nالرياض بيت مغربي تقليدي مبني حول فناء مركزي. عمارة موجَّهة نحو الداخل، تبريد طبيعي، حميمية.\n\n## لمن يناسب الرياض؟\n\nيناسب الرياض المسافرين الذين يبحثون عن تجربة أصيلة وحميمية وخدمة مخصصة. مثالي من 1 إلى 4 غرف وإقامات من 3 إلى 7 ليالٍ.\n\n## لمن يناسب الفندق؟\n\nالفنادق الدولية أنسب لرحلات العمل والمجموعات التي تتجاوز 10 أشخاص أو المسافرين الذين يفضّلون الخدمات الموحَّدة.\n\n## توصيتنا\n\nنُدير رياضات بمستوى خدمة فندقي: فريق على الموقع على مدار الساعة، فطور مشمول، كونسيرج. أفضل ما في العالمَين.',
      es: '## ¿Qué es un riad?\n\nUn riad es una casa tradicional marroquí organizada alrededor de un patio central. Arquitectura introvertida, frescor natural, intimidad.\n\n## ¿Para quién es un riad?\n\nLos riads son ideales para viajeros que buscan una experiencia auténtica, íntima y un servicio personalizado. De 1 a 4 habitaciones, estancias de 3 a 7 noches.\n\n## ¿Para quién es un hotel?\n\nLos hoteles internacionales son más adecuados para viajes de negocios, grupos de más de 10 personas o viajeros que prefieren servicios estandarizados.\n\n## Nuestra recomendación\n\nGestionamos riads con un servicio de calidad hotelera: equipo en sitio 24/7, desayuno incluido, conserjería. Lo mejor de ambos mundos.',
    },
    metaDescription: {
      fr: 'Riad ou hôtel à Marrakech : conseils pour choisir selon votre voyage.',
      en: 'Riad or hotel in Marrakech: how to pick the right stay for your trip.',
      ar: 'رياض أم فندق في مراكش: كيف تختار الأنسب لرحلتك.',
      es: 'Riad u hotel en Marrakech: cómo elegir el alojamiento adecuado para su viaje.',
    },
    heroImage: STOCK.riadCourtyard1,
    publishedAt: '2025-04-02',
    tags: ['riad-vs-hotel', 'tips'],
    category: 'Guides',
    authorName: 'Top Riads Marrakech',
    faq: [
      {
        question: {
          fr: "Un riad a-t-il l'air conditionné ?",
          en: 'Do riads have air conditioning?',
          ar: 'هل تحتوي الرياضات على مكيف؟',
          es: '¿Los riads tienen aire acondicionado?',
        },
        answer: {
          fr: 'Oui — la majorité de nos chambres sont climatisées.',
          en: 'Yes — most of our rooms are air-conditioned.',
          ar: 'نعم — معظم غرفنا مكيفة.',
          es: 'Sí — la mayoría de nuestras habitaciones están climatizadas.',
        },
      },
      {
        question: {
          fr: 'Le petit-déjeuner est-il inclus ?',
          en: 'Is breakfast included?',
          ar: 'هل الفطور مشمول؟',
          es: '¿El desayuno está incluido?',
        },
        answer: {
          fr: 'Oui, dans tous nos riads, le petit-déjeuner marocain est inclus.',
          en: 'Yes, Moroccan breakfast is included at every riad we manage.',
          ar: 'نعم، الفطور المغربي مشمول في جميع رياضاتنا.',
          es: 'Sí, el desayuno marroquí está incluido en todos nuestros riads.',
        },
      },
    ],
  },
  {
    slug: {
      fr: 'marrakech-en-avril',
      en: 'marrakech-in-april',
      ar: 'مراكش-في-أبريل',
      es: 'marrakech-en-abril',
    },
    title: {
      fr: 'Marrakech en avril : météo, événements et conseils',
      en: 'Marrakech in April: weather, events, tips',
      ar: 'مراكش في أبريل: الطقس والفعاليات والنصائح',
      es: 'Marrakech en abril: clima, eventos y consejos',
    },
    excerpt: {
      fr: "Avril est l'un des meilleurs mois pour visiter Marrakech : températures idéales, jardins en fleurs et festival international.",
      en: 'April is one of the best months to visit Marrakech: ideal weather, gardens in bloom and the International Film Festival.',
      ar: 'أبريل من أفضل أشهر السنة لزيارة مراكش: حرارة معتدلة، حدائق مزدهرة، ومهرجان دولي.',
      es: 'Abril es uno de los mejores meses para visitar Marrakech: clima ideal, jardines en flor y festival internacional.',
    },
    body: {
      fr: "## Météo en avril\n\nTempératures entre 14° et 26°C, ciel dégagé. Tenue idéale : pantalon léger + pull en soirée.\n\n## Événements\n\n- Festival international du film de Marrakech (édition spéciale printemps)\n- Marathon international de Marrakech\n\n## Nos suggestions\n\n- Réservez tôt : nos chambres se remplissent dès février pour avril.\n- Profitez du Jardin Majorelle en fin d'après-midi.",
      en: '## Weather in April\n\nTemperatures between 14°C and 26°C, clear skies. Ideal kit: light trousers and a sweater for the evening.\n\n## Events\n\n- Marrakech International Film Festival (spring edition)\n- Marrakech International Marathon\n\n## Our suggestions\n\n- Book early — our rooms fill up from February for April.\n- Visit the Majorelle Garden in the late afternoon.',
      ar: '## الطقس في أبريل\n\nالحرارة بين 14 و26 درجة، السماء صافية. الزي المناسب: سروال خفيف وسترة للمساء.\n\n## الفعاليات\n\n- مهرجان مراكش الدولي للفيلم (دورة الربيع)\n- ماراتون مراكش الدولي\n\n## اقتراحاتنا\n\n- احجز مبكراً، فإن غرفنا تمتلئ منذ فبراير لشهر أبريل.\n- استمتع بحديقة ماجوريل في نهاية فترة بعد الظهر.',
      es: '## Clima en abril\n\nTemperaturas entre 14°C y 26°C, cielos despejados. Atuendo ideal: pantalón ligero y un suéter para la noche.\n\n## Eventos\n\n- Festival Internacional de Cine de Marrakech (edición primaveral)\n- Maratón Internacional de Marrakech\n\n## Nuestras sugerencias\n\n- Reserve con antelación: nuestras habitaciones se llenan desde febrero para abril.\n- Visite el Jardín Majorelle al final de la tarde.',
    },
    metaDescription: {
      fr: "Tout savoir sur Marrakech en avril : météo, festivals, conseils d'initiés.",
      en: 'Everything about Marrakech in April: weather, festivals, insider tips.',
      ar: 'كل ما تحتاج معرفته عن مراكش في أبريل: الطقس، المهرجانات، نصائح الخبراء.',
      es: 'Todo sobre Marrakech en abril: clima, festivales y consejos de expertos.',
    },
    heroImage: STOCK.palmeraie,
    publishedAt: '2025-02-25',
    tags: ['seasonal', 'april', 'tips'],
    category: 'Saisonnier',
    authorName: 'Top Riads Marrakech',
  },
];

/* ============================================================
 * Experiences
 * ============================================================ */

export const experiences: ExperienceSeed[] = [
  {
    slug: 'hammam-traditionnel',
    name: {
      fr: 'Hammam traditionnel & gommage',
      en: 'Traditional hammam & body scrub',
      ar: 'حمّام تقليدي وتقشير',
      es: 'Hammam tradicional y exfoliación',
    },
    description: {
      fr: "Une heure de hammam traditionnel marocain dans un cadre authentique. Inclut savon noir, gommage au gant kessa, et rinçage à l'eau de fleur d'oranger.",
      en: 'One hour of traditional Moroccan hammam in an authentic setting. Includes black soap, kessa-glove scrub and an orange-flower-water rinse.',
      ar: 'ساعة من الحمّام المغربي التقليدي في فضاء أصيل. يشمل الصابون الأسود والتقشير بكيس الكسة والشطف بماء الزهر.',
      es: 'Una hora de hammam tradicional marroquí en un entorno auténtico. Incluye jabón negro, exfoliación con guante kessa y enjuague con agua de azahar.',
    },
    category: 'wellness',
    price: 45,
    durationMin: 60,
    heroImage: STOCK.hammam,
  },
  {
    slug: 'tour-medina-prive',
    name: {
      fr: 'Tour privé de la Médina',
      en: 'Private Medina tour',
      ar: 'جولة خاصة في المدينة العتيقة',
      es: 'Tour privado de la Medina',
    },
    description: {
      fr: 'Trois heures avec un guide officiel francophone (ou anglophone, hispanophone, arabophone). Souks, monuments, dégustation de pâtisseries marocaines.',
      en: 'Three hours with an official guide (French, English, Spanish or Arabic). Souks, monuments, Moroccan pastry tasting.',
      ar: 'ثلاث ساعات مع مرشد رسمي (بالفرنسية أو الإنجليزية أو الإسبانية أو العربية). أسواق ومعالم وتذوق للحلويات المغربية.',
      es: 'Tres horas con un guía oficial (francés, inglés, español o árabe). Zocos, monumentos, degustación de pastelería marroquí.',
    },
    category: 'tour',
    price: 70,
    durationMin: 180,
    heroImage: STOCK.tour,
  },
  {
    slug: 'transfert-aeroport-prive',
    name: {
      fr: 'Transfert privé aéroport',
      en: 'Private airport transfer',
      ar: 'نقل خاص من/إلى المطار',
      es: 'Traslado privado al aeropuerto',
    },
    description: {
      fr: "Berline climatisée avec chauffeur entre l'aéroport Menara et votre riad. Bouteille d'eau et serviette fraîche offertes à l'arrivée.",
      en: 'An air-conditioned saloon with a driver between Menara airport and your riad. Complimentary water and a cool towel on arrival.',
      ar: 'سيارة سيدان مكيفة مع سائق بين مطار المنارة ورياضك. عند الوصول، نقدم لك زجاجة ماء ومنشفة باردة.',
      es: 'Sedán climatizado con conductor entre el aeropuerto Menara y su riad. Agua y toalla fresca de bienvenida al llegar.',
    },
    category: 'transfer',
    price: 25,
    durationMin: 25,
    heroImage: STOCK.transfer,
  },
];
