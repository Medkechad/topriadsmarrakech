/**
 * Top Riads Marrakech — database seed.
 *
 * Run via:  npm run prisma:seed
 *
 * Populates the database with a realistic baseline so we can build & demo the
 * site without external data sources. Re-running the seed wipes the relevant
 * tables (idempotent via deleteMany) and re-creates the records.
 */

import {
  PrismaClient,
  ServiceTier,
  Locale,
  ChatbotContentType,
} from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ─────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────

function imageUrl(publicId: string, w = 1600): string {
  // Cloudinary-style URL — the cloud-name placeholder will be replaced once
  // the customer plugs their account into NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME.
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? 'demo';
  return `https://res.cloudinary.com/${cloud}/image/upload/w_${w},c_fill,q_auto,f_auto/topriads/${publicId}`;
}

// Stock Unsplash photos used as fallbacks for the demo build until real
// Cloudinary uploads exist. They are linked from the `images` JSON arrays.
const STOCK = {
  riadCourtyard1: 'https://images.unsplash.com/photo-1539020140153-e479b8c5b1bf?w=1600&q=80',
  riadCourtyard2: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600&q=80',
  riadCourtyard3: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=1600&q=80',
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
};

// ─────────────────────────────────────────────────────────────────────
// Seed
// ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🌱  Seeding Top Riads Marrakech database…');

  // Wipe in the correct order to respect FK constraints
  await prisma.chatMessage.deleteMany();
  await prisma.chatSession.deleteMany();
  await prisma.chatbotKnowledge.deleteMany();
  await prisma.review.deleteMany();
  await prisma.availability.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.whatsAppLead.deleteMany();
  await prisma.guestContact.deleteMany();
  await prisma.ownerPayout.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.operationalSop.deleteMany();
  await prisma.room.deleteMany();
  await prisma.riad.deleteMany();
  await prisma.owner.deleteMany();
  await prisma.neighbourhood.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // ──────────────── Admin user ────────────────
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'change-me-in-production';
  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await prisma.user.create({
    data: {
      email: process.env.ADMIN_EMAIL ?? 'admin@topriadsmarrakech.com',
      name: 'Admin',
      role: 'admin',
      locale: Locale.fr,
      passwordHash,
    },
  });

  // ──────────────── Neighbourhoods ────────────────
  const neighbourhoods = await Promise.all([
    prisma.neighbourhood.create({
      data: {
        slug: 'medina',
        nameFr: 'Médina',
        nameEn: 'Medina',
        nameAr: 'المدينة القديمة',
        nameEs: 'Medina',
        descriptionFr:
          "Le cœur historique de Marrakech, classé au patrimoine mondial de l'UNESCO. Un labyrinthe de ruelles, de souks et de places animées, à quelques pas seulement de la célèbre Jemaa el-Fna.",
        descriptionEn:
          "Marrakech's historic heart, a UNESCO World Heritage site. A maze of alleys, souks and bustling squares, just steps away from the legendary Jemaa el-Fna.",
        descriptionAr:
          'القلب التاريخي لمدينة مراكش المصنف ضمن التراث العالمي لليونسكو. متاهة من الأزقة والأسواق والساحات النابضة بالحياة، على بُعد خطوات من ساحة جامع الفنا الشهيرة.',
        descriptionEs:
          'El corazón histórico de Marrakech, declarado Patrimonio de la Humanidad por la UNESCO. Un laberinto de callejones, zocos y plazas animadas, a pasos de la legendaria Jemaa el-Fna.',
        seoTitleFr: 'Riads dans la Médina de Marrakech — Top Riads Marrakech',
        seoTitleEn: 'Riads in the Medina of Marrakech — Top Riads Marrakech',
        seoTitleAr: 'رياضات في مدينة مراكش القديمة — توب رياض مراكش',
        seoTitleEs: 'Riads en la Medina de Marrakech — Top Riads Marrakech',
        seoDescriptionFr:
          'Séjournez au cœur de la Médina de Marrakech dans un riad authentique géré professionnellement. Réservation directe, hôte réactif.',
        seoDescriptionEn:
          'Stay in the heart of the Marrakech Medina in an authentic riad, professionally managed. Direct booking, responsive host.',
        seoDescriptionAr:
          'إقامة في قلب المدينة العتيقة في مراكش داخل رياض أصيل بإدارة احترافية. حجز مباشر واستجابة فورية.',
        seoDescriptionEs:
          'Aloje en el corazón de la Medina de Marrakech en un riad auténtico, gestionado profesionalmente. Reserva directa, anfitrión receptivo.',
        lat: 31.6295,
        lng: -7.9811,
        heroImage: STOCK.medina,
      },
    }),
    prisma.neighbourhood.create({
      data: {
        slug: 'mouassine',
        nameFr: 'Mouassine',
        nameEn: 'Mouassine',
        nameAr: 'موّاسين',
        nameEs: 'Mouassine',
        descriptionFr:
          "Quartier raffiné de la Médina, célèbre pour sa mosquée du XVIᵉ siècle, ses fondouks restaurés et ses boutiques d'artisans. Une atmosphère plus calme que Jemaa el-Fna, à 10 minutes à pied.",
        descriptionEn:
          'A refined Medina quarter, famous for its 16th-century mosque, restored fondouks and artisan shops. A quieter atmosphere than Jemaa el-Fna, just 10 minutes on foot.',
        descriptionAr:
          'حي راقٍ من المدينة القديمة، يشتهر بمسجده الذي يعود إلى القرن السادس عشر وفنادقه التقليدية المرممة ومحلات الحرفيين فيه. أجواء أكثر هدوءاً من ساحة جامع الفنا، على بُعد عشر دقائق سيراً على الأقدام.',
        descriptionEs:
          'Un barrio refinado de la Medina, famoso por su mezquita del siglo XVI, sus fondouks restaurados y sus tiendas de artesanos. Una atmósfera más tranquila que Jemaa el-Fna, a 10 minutos a pie.',
        seoTitleFr: 'Riads à Mouassine, Marrakech — Top Riads Marrakech',
        seoTitleEn: 'Riads in Mouassine, Marrakech — Top Riads Marrakech',
        seoTitleAr: 'رياضات في موّاسين، مراكش — توب رياض مراكش',
        seoTitleEs: 'Riads en Mouassine, Marrakech — Top Riads Marrakech',
        seoDescriptionFr:
          'Découvrez nos riads dans le quartier élégant de Mouassine. Architecture authentique, calme et raffinement à 10 minutes de Jemaa el-Fna.',
        seoDescriptionEn:
          'Discover our riads in the elegant Mouassine quarter. Authentic architecture, peace and refinement, 10 minutes from Jemaa el-Fna.',
        seoDescriptionAr:
          'اكتشف رياضاتنا في حي موّاسين الأنيق. عمارة أصيلة، هدوء ورُقي على بُعد عشر دقائق من ساحة جامع الفنا.',
        seoDescriptionEs:
          'Descubra nuestros riads en el elegante barrio de Mouassine. Arquitectura auténtica, calma y refinamiento a 10 minutos de Jemaa el-Fna.',
        lat: 31.6311,
        lng: -7.9879,
        heroImage: STOCK.mouassine,
      },
    }),
    prisma.neighbourhood.create({
      data: {
        slug: 'bab-doukkala',
        nameFr: 'Bab Doukkala',
        nameEn: 'Bab Doukkala',
        nameAr: 'باب دكالة',
        nameEs: 'Bab Doukkala',
        descriptionFr:
          "Porte nord-ouest de la Médina, marché animé et authentique, idéal pour qui veut vivre Marrakech comme un local. Accès facile en taxi et proximité immédiate de Guéliz.",
        descriptionEn:
          "The north-western gate of the Medina, a lively authentic market, perfect for travellers who want to experience Marrakech like a local. Easy taxi access and immediate proximity to Guéliz.",
        descriptionAr:
          'البوابة الشمالية الغربية للمدينة العتيقة، سوق نابض بالحياة وأصيل، مثالي لمن يرغب في عيش مراكش كأحد سكانها. سهولة الوصول بسيارة الأجرة وقربٌ مباشر من حي جيليز.',
        descriptionEs:
          'La puerta noroeste de la Medina, un mercado animado y auténtico, ideal para los viajeros que quieren vivir Marrakech como un local. Fácil acceso en taxi y proximidad inmediata a Guéliz.',
        seoTitleFr: 'Riads à Bab Doukkala, Marrakech — Top Riads Marrakech',
        seoTitleEn: 'Riads in Bab Doukkala, Marrakech — Top Riads Marrakech',
        seoTitleAr: 'رياضات في باب دكالة، مراكش — توب رياض مراكش',
        seoTitleEs: 'Riads en Bab Doukkala, Marrakech — Top Riads Marrakech',
        seoDescriptionFr:
          'Réservez un riad à Bab Doukkala — accès facile, marché authentique, à 5 minutes de Jemaa el-Fna et de Guéliz.',
        seoDescriptionEn:
          'Book a riad in Bab Doukkala — easy access, authentic market, 5 minutes from Jemaa el-Fna and Guéliz.',
        seoDescriptionAr:
          'احجز رياضاً في باب دكالة — سهولة الوصول، سوق أصيل، على بُعد خمس دقائق من ساحة جامع الفنا وحي جيليز.',
        seoDescriptionEs:
          'Reserve un riad en Bab Doukkala — fácil acceso, mercado auténtico, a 5 minutos de Jemaa el-Fna y Guéliz.',
        lat: 31.6357,
        lng: -7.9974,
        heroImage: STOCK.babdoukkala,
      },
    }),
    prisma.neighbourhood.create({
      data: {
        slug: 'palmeraie',
        nameFr: 'Palmeraie',
        nameEn: 'Palmeraie',
        nameAr: 'النخيل',
        nameEs: 'Palmeraie',
        descriptionFr:
          "Oasis de palmiers à 10 km du centre, idéale pour qui cherche calme, piscines et grands espaces. Parfaite pour les familles et les séjours détente, à 20 minutes de la Médina en taxi.",
        descriptionEn:
          "A palm oasis 10 km from the centre, ideal for travellers seeking calm, pools and open spaces. Perfect for families and relaxation, 20 minutes from the Medina by taxi.",
        descriptionAr:
          'واحة من النخيل تبعد عشرة كيلومترات عن وسط المدينة، مثالية لمن يبحث عن الهدوء والمسابح والفضاءات الواسعة. ملائمة للعائلات والإقامات الاسترخائية، على بُعد عشرين دقيقة من المدينة العتيقة بسيارة أجرة.',
        descriptionEs:
          'Un oasis de palmeras a 10 km del centro, ideal para quienes buscan calma, piscinas y grandes espacios. Perfecto para familias y estancias relajantes, a 20 minutos de la Medina en taxi.',
        seoTitleFr: 'Riads et villas à la Palmeraie de Marrakech — Top Riads Marrakech',
        seoTitleEn: 'Riads and villas in the Palmeraie of Marrakech — Top Riads Marrakech',
        seoTitleAr: 'رياضات وفيلات في نخيل مراكش — توب رياض مراكش',
        seoTitleEs: 'Riads y villas en la Palmeraie de Marrakech — Top Riads Marrakech',
        seoDescriptionFr:
          'Détendez-vous dans nos riads de la Palmeraie de Marrakech. Piscines, palmiers, espace — à 20 minutes du centre.',
        seoDescriptionEn:
          'Relax in our riads in the Palmeraie of Marrakech. Pools, palm trees, space — 20 minutes from the centre.',
        seoDescriptionAr:
          'استرخِ في رياضاتنا في نخيل مراكش. مسابح، نخيل، فضاءات واسعة — على بُعد عشرين دقيقة من وسط المدينة.',
        seoDescriptionEs:
          'Relájese en nuestros riads de la Palmeraie de Marrakech. Piscinas, palmeras, espacio — a 20 minutos del centro.',
        lat: 31.6800,
        lng: -7.9500,
        heroImage: STOCK.palmeraie,
      },
    }),
  ]);
  console.log(`  ✓ ${neighbourhoods.length} neighbourhoods`);

  // ──────────────── Owners ────────────────
  const ownerJardin = await prisma.owner.create({
    data: {
      name: 'Aïcha Benali',
      phone: '+212600000001',
      whatsapp: '+212600000001',
      email: 'aicha.benali@example.com',
      serviceTier: ServiceTier.full,
      commissionRate: 22,
      setupFeePaid: true,
      contractSignedAt: new Date('2025-01-15'),
      contractEndAt: new Date('2026-01-15'),
      bufferFundBalance: 250,
      notes: 'Owner of Riad Jardin Secret. Lives in Casablanca, fully delegates operations.',
    },
  });
  const ownerAtlas = await prisma.owner.create({
    data: {
      name: 'Hassan El Idrissi',
      phone: '+212600000002',
      whatsapp: '+212600000002',
      email: 'hassan@example.com',
      serviceTier: ServiceTier.premium,
      commissionRate: 25,
      setupFeePaid: true,
      contractSignedAt: new Date('2024-09-01'),
      contractEndAt: new Date('2026-09-01'),
      bufferFundBalance: 300,
      notes: 'Premium tier — we handle pro photography & repositioning.',
    },
  });
  const ownerPalmeraie = await prisma.owner.create({
    data: {
      name: 'Sophie Lambert',
      phone: '+33600000003',
      whatsapp: '+33600000003',
      email: 'sophie.lambert@example.com',
      serviceTier: ServiceTier.full,
      commissionRate: 22,
      setupFeePaid: true,
      contractSignedAt: new Date('2025-02-20'),
      contractEndAt: new Date('2026-02-20'),
      bufferFundBalance: 200,
      notes: 'Owner of Riad Palmeraie. Based in Paris.',
    },
  });
  console.log('  ✓ 3 owners');

  // ──────────────── Riads ────────────────
  const riadJardin = await prisma.riad.create({
    data: {
      slug: 'riad-jardin-secret',
      ownerId: ownerJardin.id,
      neighbourhoodSlug: 'mouassine',
      address: '12 Derb Sidi Bouloukate, Mouassine, 40000 Marrakech',
      lat: 31.6321,
      lng: -7.9871,
      stars: 4,
      tier: ServiceTier.full,
      heroImage: STOCK.riadCourtyard1,
      images: [STOCK.riadCourtyard1, STOCK.room1, STOCK.pool],
      amenitiesJson: ['pool', 'rooftop_terrace', 'wifi', 'breakfast_included', 'air_conditioning'],
      nameFr: 'Riad Jardin Secret',
      nameEn: 'Riad Jardin Secret',
      nameAr: 'رياض الحديقة السرية',
      nameEs: 'Riad Jardín Secreto',
      taglineFr: 'Une oasis cachée au cœur de Mouassine',
      taglineEn: 'A hidden oasis in the heart of Mouassine',
      taglineAr: 'واحة خفية في قلب موّاسين',
      taglineEs: 'Un oasis escondido en el corazón de Mouassine',
      descriptionFr:
        "Riad du XIXᵉ siècle entièrement rénové, dissimulé derrière une porte cloutée du derb Sidi Bouloukate. Trois patios à fontaine, un toit-terrasse avec vue sur l'Atlas, une petite piscine d'eau froide et six chambres climatisées. Petit-déjeuner inclus, équipe francophone et arabophone disponible 24/7.",
      descriptionEn:
        "A 19th-century riad fully renovated, hidden behind a studded door on derb Sidi Bouloukate. Three fountain courtyards, a rooftop terrace with views of the Atlas mountains, a cool plunge pool and six air-conditioned rooms. Breakfast included; French- and Arabic-speaking team on call 24/7.",
      descriptionAr:
        'رياض من القرن التاسع عشر مُجدَّد بالكامل، مخفي خلف باب مرصع بالمسامير في درب سيدي بولكات. ثلاث أفنية ذات نوافير، سطح بإطلالة على جبال الأطلس، مسبح صغير بمياه باردة وست غرف مكيفة. الفطور مشمول، فريق يتحدث الفرنسية والعربية متاح على مدار الساعة.',
      descriptionEs:
        'Riad del siglo XIX completamente renovado, escondido tras una puerta tachonada del derb Sidi Bouloukate. Tres patios con fuente, una terraza con vistas al Atlas, una pequeña piscina de agua fría y seis habitaciones con aire acondicionado. Desayuno incluido; equipo francófono y arabófono disponible 24/7.',
    },
  });

  const riadAtlas = await prisma.riad.create({
    data: {
      slug: 'riad-atlas',
      ownerId: ownerAtlas.id,
      neighbourhoodSlug: 'medina',
      address: '45 Derb el Cadi, Medina, 40000 Marrakech',
      lat: 31.6280,
      lng: -7.9805,
      stars: 5,
      tier: ServiceTier.premium,
      heroImage: STOCK.riadCourtyard2,
      images: [STOCK.riadCourtyard2, STOCK.room2, STOCK.room3],
      amenitiesJson: ['rooftop_terrace', 'wifi', 'breakfast_included', 'air_conditioning', 'hammam', 'concierge'],
      nameFr: 'Riad Atlas',
      nameEn: 'Riad Atlas',
      nameAr: 'رياض أطلس',
      nameEs: 'Riad Atlas',
      taglineFr: "À deux pas de Jemaa el-Fna, le luxe d'un riad authentique",
      taglineEn: "Steps from Jemaa el-Fna — the luxury of an authentic riad",
      taglineAr: 'على بعد خطوات من جامع الفنا، رفاهية رياض أصيل',
      taglineEs: 'A pasos de Jemaa el-Fna, el lujo de un riad auténtico',
      descriptionFr:
        "À 4 minutes à pied de la place Jemaa el-Fna, ce riad cinq étoiles allie zellige traditionnel et confort contemporain. Quatre suites spacieuses, hammam privé, restaurant gastronomique sur le toit-terrasse et service de conciergerie 24/7. Idéal pour un séjour romantique ou un voyage d'exception.",
      descriptionEn:
        "Just 4 minutes on foot from Jemaa el-Fna, this five-star riad blends traditional zellige with contemporary comfort. Four spacious suites, a private hammam, a fine-dining rooftop restaurant and 24/7 concierge service. Ideal for romantic getaways or a once-in-a-lifetime trip.",
      descriptionAr:
        'على بُعد أربع دقائق سيراً على الأقدام من ساحة جامع الفنا، يجمع هذا الرياض الفاخر من فئة الخمس نجوم بين الزليج التقليدي والراحة العصرية. أربع أجنحة فسيحة، حمّام خاص، مطعم راقٍ على السطح وخدمة كونسيرج على مدار الساعة. مثالي للإقامات الرومانسية والرحلات الاستثنائية.',
      descriptionEs:
        'A solo 4 minutos a pie de Jemaa el-Fna, este riad de cinco estrellas combina el zellige tradicional con la comodidad contemporánea. Cuatro suites amplias, hammam privado, restaurante gastronómico en la terraza y conserjería 24/7. Ideal para escapadas románticas o un viaje excepcional.',
    },
  });

  const riadPalmeraie = await prisma.riad.create({
    data: {
      slug: 'riad-palmeraie',
      ownerId: ownerPalmeraie.id,
      neighbourhoodSlug: 'palmeraie',
      address: 'Route de Fès, Km 8, Palmeraie, 40000 Marrakech',
      lat: 31.6810,
      lng: -7.9420,
      stars: 4,
      tier: ServiceTier.full,
      heroImage: STOCK.pool,
      images: [STOCK.pool, STOCK.riadCourtyard3, STOCK.room4, STOCK.room5],
      amenitiesJson: ['pool', 'garden', 'wifi', 'breakfast_included', 'air_conditioning', 'parking', 'family_friendly'],
      nameFr: 'Riad Palmeraie',
      nameEn: 'Riad Palmeraie',
      nameAr: 'رياض النخيل',
      nameEs: 'Riad Palmeraie',
      taglineFr: 'Détente, palmiers et grande piscine à 20 min du centre',
      taglineEn: 'Relax, palm trees and a large pool — 20 min from the centre',
      taglineAr: 'استرخاء، نخيل ومسبح كبير على بُعد 20 دقيقة من المدينة',
      taglineEs: 'Relax, palmeras y gran piscina a 20 min del centro',
      descriptionFr:
        "À 20 minutes en taxi de la Médina, ce grand riad de la Palmeraie offre 5 chambres autour d'un jardin de palmiers et d'une piscine de 12 mètres. Idéal pour familles et groupes d'amis souhaitant calme et grand espace. Parking privé, transferts aéroport possibles, petit-déjeuner servi au bord de la piscine.",
      descriptionEn:
        "A 20-minute taxi ride from the Medina, this large Palmeraie riad offers 5 rooms around a palm garden and a 12-metre pool. Ideal for families and groups of friends seeking calm and space. Private parking, airport transfers available, breakfast served by the pool.",
      descriptionAr:
        'على بُعد عشرين دقيقة بسيارة أجرة من المدينة العتيقة، يضم هذا الرياض الكبير في النخيل خمس غرف حول حديقة من النخيل ومسبح بطول 12 متراً. مثالي للعائلات ومجموعات الأصدقاء الباحثين عن الهدوء والفضاءات الواسعة. مواقف سيارات خاصة، إمكانية تنظيم نقل من المطار، وفطور يُقدَّم بجانب المسبح.',
      descriptionEs:
        'A 20 minutos en taxi de la Medina, este gran riad de la Palmeraie ofrece 5 habitaciones alrededor de un jardín de palmeras y una piscina de 12 metros. Ideal para familias y grupos de amigos que buscan calma y espacio. Parking privado, traslados al aeropuerto disponibles, desayuno servido junto a la piscina.',
    },
  });
  console.log('  ✓ 3 riads');

  // ──────────────── Rooms ────────────────
  const rooms = await Promise.all([
    // Riad Jardin Secret — 3 rooms
    prisma.room.create({
      data: {
        slug: 'jardin-secret-suite-jasmin',
        riadId: riadJardin.id,
        nameFr: 'Suite Jasmin',
        nameEn: 'Jasmin Suite',
        nameAr: 'جناح الياسمين',
        nameEs: 'Suite Jazmín',
        descriptionFr:
          'Suite de 32 m² au premier étage, lit king-size, salle de bain en tadelakt, vue sur le patio principal. Couples et voyages d\'anniversaire.',
        descriptionEn:
          'A 32 m² first-floor suite, king-size bed, tadelakt bathroom, overlooking the main patio. Couples and anniversary stays.',
        descriptionAr:
          'جناح بمساحة 32 متراً مربعاً في الطابق الأول، سرير كينغ، حمام مكسي بالتادلاكت، يطل على الفناء الرئيسي. مثالي للأزواج وذكرى الذكرى السنوية.',
        descriptionEs:
          'Suite de 32 m² en la primera planta, cama king-size, baño de tadelakt, con vista al patio principal. Para parejas y aniversarios.',
        basePricePerNight: 95,
        capacity: 2,
        bedConfiguration: 'King',
        sizeSqm: 32,
        amenitiesJson: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included', 'safe', 'patio_view'],
        images: [STOCK.room1, STOCK.riadCourtyard1],
      },
    }),
    prisma.room.create({
      data: {
        slug: 'jardin-secret-chambre-rose',
        riadId: riadJardin.id,
        nameFr: 'Chambre Rose',
        nameEn: 'Rose Room',
        nameAr: 'غرفة الورد',
        nameEs: 'Habitación Rosa',
        descriptionFr:
          'Chambre cosy de 22 m², décorée dans des teintes terracotta. Idéale pour un voyageur seul ou un court séjour à deux.',
        descriptionEn:
          'A cosy 22 m² room decorated in terracotta tones. Ideal for solo travellers or a short couples stay.',
        descriptionAr:
          'غرفة دافئة بمساحة 22 متراً مربعاً بألوان التراكوتا. مثالية للمسافر الفردي أو لإقامة قصيرة لشخصين.',
        descriptionEs:
          'Habitación acogedora de 22 m², decorada en tonos terracota. Ideal para viajeros solos o una estancia corta en pareja.',
        basePricePerNight: 75,
        capacity: 2,
        bedConfiguration: 'Queen',
        sizeSqm: 22,
        amenitiesJson: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included'],
        images: [STOCK.room2],
      },
    }),
    prisma.room.create({
      data: {
        slug: 'jardin-secret-suite-menthe',
        riadId: riadJardin.id,
        nameFr: 'Suite Menthe',
        nameEn: 'Mint Suite',
        nameAr: 'جناح النعناع',
        nameEs: 'Suite Menta',
        descriptionFr:
          'Grande suite familiale de 38 m² avec un coin salon et lit gigogne pour un enfant. Vue partielle sur la piscine.',
        descriptionEn:
          'Large family suite of 38 m² with a sitting area and a trundle bed for one child. Partial pool view.',
        descriptionAr:
          'جناح عائلي كبير بمساحة 38 متراً مربعاً مع ركن جلوس وسرير منزلق لطفل واحد. إطلالة جزئية على المسبح.',
        descriptionEs:
          'Gran suite familiar de 38 m² con zona de estar y cama nido para un niño. Vista parcial a la piscina.',
        basePricePerNight: 110,
        capacity: 3,
        bedConfiguration: 'King + 1 single',
        sizeSqm: 38,
        amenitiesJson: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included', 'family_friendly', 'pool_view'],
        images: [STOCK.room3],
      },
    }),
    // Riad Atlas — 2 suites (premium)
    prisma.room.create({
      data: {
        slug: 'atlas-suite-royale',
        riadId: riadAtlas.id,
        nameFr: 'Suite Royale',
        nameEn: 'Royal Suite',
        nameAr: 'الجناح الملكي',
        nameEs: 'Suite Real',
        descriptionFr:
          'Suite signature de 45 m² avec cheminée, baignoire en marbre, terrasse privée donnant sur la Koutoubia. Petit-déjeuner servi en chambre.',
        descriptionEn:
          'Signature 45 m² suite with fireplace, marble bath and a private terrace overlooking the Koutoubia. Breakfast in-room.',
        descriptionAr:
          'جناح مميز بمساحة 45 متراً مربعاً يضم مدفأة وحوض استحمام من الرخام وتراساً خاصاً يطل على صومعة الكتبية. الفطور في الغرفة.',
        descriptionEs:
          'Suite emblemática de 45 m² con chimenea, bañera de mármol y terraza privada con vistas a la Koutoubia. Desayuno en la habitación.',
        basePricePerNight: 150,
        capacity: 2,
        bedConfiguration: 'King',
        sizeSqm: 45,
        amenitiesJson: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included', 'fireplace', 'private_terrace', 'concierge', 'koutoubia_view'],
        images: [STOCK.room4, STOCK.riadCourtyard2],
      },
    }),
    prisma.room.create({
      data: {
        slug: 'atlas-suite-medina',
        riadId: riadAtlas.id,
        nameFr: 'Suite Médina',
        nameEn: 'Medina Suite',
        nameAr: 'جناح المدينة',
        nameEs: 'Suite Medina',
        descriptionFr:
          'Suite de 36 m² au design contemporain marocain. Salle de bain en tadelakt avec douche à l\'italienne, vue sur le patio principal.',
        descriptionEn:
          'A 36 m² contemporary Moroccan-design suite. Tadelakt bathroom with walk-in shower, view over the main patio.',
        descriptionAr:
          'جناح بمساحة 36 متراً مربعاً بتصميم مغربي معاصر. حمام مكسي بالتادلاكت مع دش مفتوح، يطل على الفناء الرئيسي.',
        descriptionEs:
          'Suite de 36 m² con diseño marroquí contemporáneo. Baño de tadelakt con ducha a ras de suelo, vista al patio principal.',
        basePricePerNight: 130,
        capacity: 2,
        bedConfiguration: 'King',
        sizeSqm: 36,
        amenitiesJson: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included', 'patio_view', 'concierge'],
        images: [STOCK.room2],
      },
    }),
    // Riad Palmeraie — 3 rooms
    prisma.room.create({
      data: {
        slug: 'palmeraie-chambre-oasis',
        riadId: riadPalmeraie.id,
        nameFr: 'Chambre Oasis',
        nameEn: 'Oasis Room',
        nameAr: 'غرفة الواحة',
        nameEs: 'Habitación Oasis',
        descriptionFr:
          'Chambre double de 24 m² avec terrasse privée donnant sur le jardin de palmiers. Accès direct à la piscine.',
        descriptionEn:
          'A 24 m² double room with a private terrace overlooking the palm garden. Direct access to the pool.',
        descriptionAr:
          'غرفة مزدوجة بمساحة 24 متراً مربعاً مع تراس خاص يطل على حديقة النخيل. وصول مباشر إلى المسبح.',
        descriptionEs:
          'Habitación doble de 24 m² con terraza privada con vistas al jardín de palmeras. Acceso directo a la piscina.',
        basePricePerNight: 85,
        capacity: 2,
        bedConfiguration: 'Queen',
        sizeSqm: 24,
        amenitiesJson: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included', 'pool_access', 'garden_view'],
        images: [STOCK.room5, STOCK.pool],
      },
    }),
    prisma.room.create({
      data: {
        slug: 'palmeraie-suite-famille',
        riadId: riadPalmeraie.id,
        nameFr: 'Suite Famille',
        nameEn: 'Family Suite',
        nameAr: 'جناح العائلة',
        nameEs: 'Suite Familiar',
        descriptionFr:
          'Grande suite familiale de 50 m² : une chambre parentale, un lit gigogne pour deux enfants, kitchenette et terrasse privée.',
        descriptionEn:
          "Large 50 m² family suite: parents' bedroom, trundle bed for two children, kitchenette and private terrace.",
        descriptionAr:
          'جناح عائلي كبير بمساحة 50 متراً مربعاً يشمل غرفة نوم للوالدَين وسريراً منزلقاً لطفلَين ومطبخاً صغيراً وتراساً خاصاً.',
        descriptionEs:
          'Gran suite familiar de 50 m²: dormitorio de padres, cama nido para dos niños, kitchenette y terraza privada.',
        basePricePerNight: 140,
        capacity: 4,
        bedConfiguration: 'King + 2 singles',
        sizeSqm: 50,
        amenitiesJson: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included', 'family_friendly', 'kitchenette', 'private_terrace', 'pool_view'],
        images: [STOCK.room4],
      },
    }),
    prisma.room.create({
      data: {
        slug: 'palmeraie-chambre-bedouine',
        riadId: riadPalmeraie.id,
        nameFr: 'Chambre Bédouine',
        nameEn: 'Bedouin Room',
        nameAr: 'غرفة بدوية',
        nameEs: 'Habitación Beduina',
        descriptionFr:
          'Chambre double de 20 m² au charme berbère, idéale pour un court séjour en couple ou une halte avant le désert.',
        descriptionEn:
          'A 20 m² double room with a Berber feel, ideal for a short couple stay or a stopover before heading to the desert.',
        descriptionAr:
          'غرفة مزدوجة بمساحة 20 متراً مربعاً بطابع أمازيغي، مثالية لإقامة قصيرة لشخصين أو محطة قبل الانطلاق نحو الصحراء.',
        descriptionEs:
          'Habitación doble de 20 m² con encanto bereber, ideal para una estancia corta en pareja o como parada antes del desierto.',
        basePricePerNight: 65,
        capacity: 2,
        bedConfiguration: 'Queen',
        sizeSqm: 20,
        amenitiesJson: ['wifi', 'air_conditioning', 'private_bathroom', 'breakfast_included'],
        images: [STOCK.room1],
      },
    }),
  ]);
  console.log(`  ✓ ${rooms.length} rooms`);

  // ──────────────── Reviews (5) ────────────────
  await prisma.review.createMany({
    data: [
      {
        riadId: riadJardin.id,
        guestName: 'Camille R.',
        rating: 5,
        comment:
          "Séjour magique au Riad Jardin Secret. L'équipe a répondu en 10 minutes à chacun de nos messages WhatsApp, le petit-déjeuner sur le toit-terrasse était sublime. On reviendra.",
        language: Locale.fr,
        approved: true,
      },
      {
        riadId: riadJardin.id,
        guestName: 'James W.',
        rating: 5,
        comment:
          "Hidden gem in the Mouassine quarter. Pool was a lifesaver in the August heat and the staff arranged a Hammam visit on 30 minutes' notice. Highly recommend.",
        language: Locale.en,
        approved: true,
      },
      {
        riadId: riadAtlas.id,
        guestName: 'Sara M.',
        rating: 5,
        comment:
          'تجربة لا تُنسى في رياض أطلس. الجناح الملكي رائع، الفطور لذيذ جداً والموقع قريب جداً من ساحة جامع الفنا. شكراً للفريق المحترف.',
        language: Locale.ar,
        approved: true,
      },
      {
        riadId: riadAtlas.id,
        guestName: 'Pablo G.',
        rating: 4,
        comment:
          'Riad de muy alta calidad cerca de la Jemaa el-Fna. La única pega: por la noche se oye algo el ruido de la plaza. Por lo demás, todo perfecto.',
        language: Locale.es,
        approved: true,
      },
      {
        riadId: riadPalmeraie.id,
        guestName: 'Famille Dupont',
        rating: 5,
        comment:
          'Parfait pour les enfants : grande piscine, jardin sécurisé, équipe attentionnée. Les transferts aéroport organisés par Top Riads ont été impeccables.',
        language: Locale.fr,
        approved: true,
      },
    ],
  });
  console.log('  ✓ 5 reviews');

  // ──────────────── Blog posts (3) ────────────────
  await prisma.blogPost.createMany({
    data: [
      {
        slugFr: 'guide-medina-marrakech',
        slugEn: 'marrakech-medina-guide',
        slugAr: 'دليل-المدينة-القديمة-مراكش',
        slugEs: 'guia-medina-marrakech',
        titleFr: 'Guide complet de la Médina de Marrakech',
        titleEn: 'The complete guide to the Marrakech Medina',
        titleAr: 'الدليل الشامل لمدينة مراكش العتيقة',
        titleEs: 'Guía completa de la Medina de Marrakech',
        excerptFr:
          "Tout ce qu'il faut savoir avant de séjourner dans la Médina : où dormir, quoi voir, comment se déplacer, et nos conseils d'initiés.",
        excerptEn:
          'Everything you need to know before staying in the Medina: where to sleep, what to see, how to get around — plus our insider tips.',
        excerptAr:
          'كل ما تحتاج معرفته قبل الإقامة في المدينة العتيقة: أين تنام وماذا تشاهد وكيف تتنقل، إضافةً إلى نصائح من خبراء المنطقة.',
        excerptEs:
          'Todo lo que hay que saber antes de alojarse en la Medina: dónde dormir, qué ver, cómo moverse y nuestros consejos de expertos.',
        bodyFr:
          "## Pourquoi séjourner dans la Médina\n\nLa Médina de Marrakech est l'âme de la ville. Y séjourner, c'est plonger dans un labyrinthe de souks, mosquées et riads centenaires…\n\n## Où dormir\n\nNous gérons trois riads dans la Médina et ses extensions : [Riad Jardin Secret](/riads/riad-jardin-secret) à Mouassine, [Riad Atlas](/riads/riad-atlas) près de Jemaa el-Fna, et [Riad Palmeraie](/riads/riad-palmeraie) à 20 minutes en taxi pour qui préfère le calme.\n\n## Quoi voir\n\n- Place Jemaa el-Fna\n- Souks Semmarine et des Teinturiers\n- Médersa Ben Youssef\n- Palais Bahia\n\n## Conseils d'initiés\n\nMarchez tôt le matin (avant 10h) pour photographier les souks sans la foule. Dînez sur la terrasse du Riad Atlas pour la vue Koutoubia au coucher du soleil.",
        bodyEn:
          "## Why stay in the Medina\n\nThe Marrakech Medina is the soul of the city. Staying here means diving into a maze of souks, mosques and centuries-old riads…\n\n## Where to sleep\n\nWe operate three riads in the Medina and its extensions: [Riad Jardin Secret](/en/riads/riad-jardin-secret) in Mouassine, [Riad Atlas](/en/riads/riad-atlas) near Jemaa el-Fna, and [Riad Palmeraie](/en/riads/riad-palmeraie) — a 20-minute taxi ride for those who prefer the quiet.\n\n## What to see\n\n- Jemaa el-Fna\n- Semmarine and Dyers' souks\n- Ben Youssef Medersa\n- Bahia Palace\n\n## Insider tips\n\nWalk early (before 10am) to photograph the souks crowd-free. Dine on the Riad Atlas rooftop for sunset views of the Koutoubia.",
        bodyAr:
          '## لماذا تختار الإقامة في المدينة العتيقة\n\nالمدينة العتيقة في مراكش هي روح المدينة. الإقامة فيها تعني الغوص في متاهة من الأسواق والمساجد والرياضات التي يعود تاريخها إلى قرون…\n\n## أين تنام\n\nنُدير ثلاثة رياضات في المدينة العتيقة ومحيطها: [رياض الحديقة السرية](/ar/riads/riad-jardin-secret) في موّاسين، و[رياض أطلس](/ar/riads/riad-atlas) قرب ساحة جامع الفنا، و[رياض النخيل](/ar/riads/riad-palmeraie) على بُعد عشرين دقيقة بسيارة أجرة لمن يفضّل الهدوء.\n\n## ماذا تشاهد\n\n- ساحة جامع الفنا\n- سوق السمارين وسوق الصبّاغين\n- مدرسة بن يوسف\n- قصر الباهية\n\n## نصائح من الخبراء\n\nتجوّل في الصباح الباكر (قبل العاشرة) لتلتقط صور الأسواق بدون ازدحام. تناول العشاء على سطح رياض أطلس لمشاهدة صومعة الكتبية عند غروب الشمس.',
        bodyEs:
          '## Por qué alojarse en la Medina\n\nLa Medina de Marrakech es el alma de la ciudad. Hospedarse aquí significa sumergirse en un laberinto de zocos, mezquitas y riads centenarios…\n\n## Dónde dormir\n\nGestionamos tres riads en la Medina y sus extensiones: [Riad Jardín Secreto](/es/riads/riad-jardin-secret) en Mouassine, [Riad Atlas](/es/riads/riad-atlas) cerca de Jemaa el-Fna y [Riad Palmeraie](/es/riads/riad-palmeraie) a 20 minutos en taxi para quien prefiera la calma.\n\n## Qué ver\n\n- Jemaa el-Fna\n- Zocos Semmarine y de los Tintoreros\n- Medersa Ben Youssef\n- Palacio Bahía\n\n## Consejos de expertos\n\nCamine temprano (antes de las 10) para fotografiar los zocos sin gente. Cene en la terraza del Riad Atlas para ver la Koutoubia al atardecer.',
        metaDescriptionFr: "Le guide ultime de la Médina de Marrakech : où dormir, quoi voir, comment se déplacer.",
        metaDescriptionEn: 'The ultimate guide to the Marrakech Medina: where to sleep, what to see, how to get around.',
        metaDescriptionAr: 'الدليل الأمثل لمدينة مراكش العتيقة: أين تنام، ماذا تشاهد، كيف تتنقل.',
        metaDescriptionEs: 'La guía definitiva de la Medina de Marrakech: dónde dormir, qué ver, cómo moverse.',
        heroImage: STOCK.medina,
        publishedAt: new Date('2025-03-12'),
        tags: ['neighbourhood-guide', 'medina', 'tips'],
        category: 'Guides',
      },
      {
        slugFr: 'riad-vs-hotel-marrakech',
        slugEn: 'riad-vs-hotel-marrakech',
        slugAr: 'رياض-أم-فندق-مراكش',
        slugEs: 'riad-vs-hotel-marrakech',
        titleFr: 'Riad ou hôtel à Marrakech : que choisir ?',
        titleEn: 'Riad or hotel in Marrakech: which should you choose?',
        titleAr: 'رياض أم فندق في مراكش: ماذا تختار؟',
        titleEs: 'Riad u hotel en Marrakech: ¿qué elegir?',
        excerptFr:
          "Les avantages et inconvénients d'un riad par rapport à un hôtel à Marrakech, et comment savoir lequel correspond à votre voyage.",
        excerptEn:
          'The pros and cons of a riad versus a hotel in Marrakech, and how to choose the right one for your trip.',
        excerptAr:
          'مزايا الرياض وعيوبه مقارنةً بالفندق في مراكش، وكيف تختار الأنسب لرحلتك.',
        excerptEs:
          'Ventajas e inconvenientes de un riad frente a un hotel en Marrakech, y cómo elegir el adecuado para su viaje.',
        bodyFr:
          "## Qu'est-ce qu'un riad ?\n\nUn riad est une maison traditionnelle marocaine organisée autour d'un patio central…\n\n## Riad : pour qui ?\n\nUn riad convient aux voyageurs qui veulent une expérience authentique, intime, avec un service personnalisé.\n\n## Hôtel : pour qui ?\n\nUn hôtel international convient mieux aux voyages d'affaires…\n\n## Notre recommandation\n\nNous gérons des riads avec un standard de service hôtelier : voir [nos chambres](/riads).",
        bodyEn:
          "## What is a riad?\n\nA riad is a traditional Moroccan house built around a central courtyard…\n\n## Who is a riad for?\n\nRiads suit travellers seeking an authentic, intimate experience with personalised service.\n\n## Who is a hotel for?\n\nInternational hotels are better suited to business trips…\n\n## Our take\n\nWe operate riads with hotel-grade service: see [our rooms](/en/riads).",
        bodyAr:
          '## ما هو الرياض؟\n\nالرياض بيت مغربي تقليدي مبني حول فناء مركزي…\n\n## لمن يناسب الرياض؟\n\nيناسب الرياض المسافرين الذين يبحثون عن تجربة أصيلة وحميمية وخدمة مخصصة.\n\n## لمن يناسب الفندق؟\n\nالفنادق الدولية أنسب لرحلات العمل…\n\n## توصيتنا\n\nنُدير رياضات بمستوى خدمة فندقي: تصفح [غرفنا](/ar/riads).',
        bodyEs:
          '## ¿Qué es un riad?\n\nUn riad es una casa tradicional marroquí organizada alrededor de un patio central…\n\n## ¿Para quién es un riad?\n\nLos riads son ideales para viajeros que buscan una experiencia auténtica, íntima y un servicio personalizado.\n\n## ¿Para quién es un hotel?\n\nLos hoteles internacionales son más adecuados para viajes de negocios…\n\n## Nuestra recomendación\n\nGestionamos riads con un servicio de calidad hotelera: vea [nuestras habitaciones](/es/riads).',
        metaDescriptionFr: 'Riad ou hôtel à Marrakech : conseils pour choisir selon votre voyage.',
        metaDescriptionEn: 'Riad or hotel in Marrakech: how to pick the right stay for your trip.',
        metaDescriptionAr: 'رياض أم فندق في مراكش: كيف تختار الأنسب لرحلتك.',
        metaDescriptionEs: 'Riad u hotel en Marrakech: cómo elegir el alojamiento adecuado para su viaje.',
        heroImage: STOCK.riadCourtyard1,
        publishedAt: new Date('2025-04-02'),
        tags: ['riad-vs-hotel', 'tips'],
        category: 'Guides',
        faqJson: [
          { q: { fr: "Un riad a-t-il l'air conditionné ?", en: 'Do riads have air conditioning?', ar: 'هل تحتوي الرياضات على مكيف؟', es: '¿Los riads tienen aire acondicionado?' }, a: { fr: 'La majorité de nos chambres sont climatisées.', en: 'Most of our rooms are air-conditioned.', ar: 'معظم غرفنا مكيفة.', es: 'La mayoría de nuestras habitaciones están climatizadas.' } },
        ],
      },
      {
        slugFr: 'marrakech-en-avril',
        slugEn: 'marrakech-in-april',
        slugAr: 'مراكش-في-أبريل',
        slugEs: 'marrakech-en-abril',
        titleFr: 'Marrakech en avril : météo, événements et conseils',
        titleEn: 'Marrakech in April: weather, events, tips',
        titleAr: 'مراكش في أبريل: الطقس والفعاليات والنصائح',
        titleEs: 'Marrakech en abril: clima, eventos y consejos',
        excerptFr:
          "Avril est l'un des meilleurs mois pour visiter Marrakech : températures idéales, jardins en fleurs et festival international.",
        excerptEn:
          'April is one of the best months to visit Marrakech: ideal weather, gardens in bloom and the International Film Festival.',
        excerptAr:
          'أبريل من أفضل أشهر السنة لزيارة مراكش: حرارة معتدلة، حدائق مزدهرة، ومهرجان دولي.',
        excerptEs:
          'Abril es uno de los mejores meses para visitar Marrakech: clima ideal, jardines en flor y festival internacional.',
        bodyFr:
          "## Météo en avril\n\nTempératures entre 14° et 26°C, ciel dégagé. Tenue idéale : pantalon léger + pull en soirée.\n\n## Événements\n\n- Festival international du film de Marrakech (édition spéciale printemps)\n- Marathon international de Marrakech\n\n## Nos suggestions\n\n- Réservez tôt : [nos chambres](/riads) se remplissent dès février pour avril.\n- Profitez du Jardin Majorelle en fin d'après-midi.",
        bodyEn:
          '## Weather in April\n\nTemperatures between 14°C and 26°C, clear skies. Ideal kit: light trousers and a sweater for the evening.\n\n## Events\n\n- Marrakech International Film Festival (spring edition)\n- Marrakech International Marathon\n\n## Our suggestions\n\n- Book early — [our rooms](/en/riads) fill up from February for April.\n- Visit the Majorelle Garden in the late afternoon.',
        bodyAr:
          '## الطقس في أبريل\n\nالحرارة بين 14 و26 درجة، السماء صافية. الزي المناسب: سروال خفيف وسترة للمساء.\n\n## الفعاليات\n\n- مهرجان مراكش الدولي للفيلم (دورة الربيع)\n- ماراتون مراكش الدولي\n\n## اقتراحاتنا\n\n- احجز مبكراً، فإن [غرفنا](/ar/riads) تمتلئ منذ فبراير لشهر أبريل.\n- استمتع بحديقة ماجوريل في نهاية فترة بعد الظهر.',
        bodyEs:
          '## Clima en abril\n\nTemperaturas entre 14°C y 26°C, cielos despejados. Atuendo ideal: pantalón ligero y un suéter para la noche.\n\n## Eventos\n\n- Festival Internacional de Cine de Marrakech (edición primaveral)\n- Maratón Internacional de Marrakech\n\n## Nuestras sugerencias\n\n- Reserve con antelación: [nuestras habitaciones](/es/riads) se llenan desde febrero para abril.\n- Visite el Jardín Majorelle al final de la tarde.',
        metaDescriptionFr: "Tout savoir sur Marrakech en avril : météo, festivals, conseils d'initiés.",
        metaDescriptionEn: 'Everything about Marrakech in April: weather, festivals, insider tips.',
        metaDescriptionAr: 'كل ما تحتاج معرفته عن مراكش في أبريل: الطقس، المهرجانات، نصائح الخبراء.',
        metaDescriptionEs: 'Todo sobre Marrakech en abril: clima, festivales y consejos de expertos.',
        heroImage: STOCK.palmeraie,
        publishedAt: new Date('2025-02-25'),
        tags: ['seasonal', 'april', 'tips'],
        category: 'Saisonnier',
      },
    ],
  });
  console.log('  ✓ 3 blog posts');

  // ──────────────── Experiences (3) ────────────────
  await prisma.experience.createMany({
    data: [
      {
        slug: 'hammam-traditionnel',
        nameFr: 'Hammam traditionnel & gommage',
        nameEn: 'Traditional hammam & body scrub',
        nameAr: 'حمّام تقليدي وتقشير',
        nameEs: 'Hammam tradicional y exfoliación',
        descriptionFr:
          "Une heure de hammam traditionnel marocain dans un cadre authentique. Inclut savon noir, gommage au gant kessa, et rinçage à l'eau de fleur d'oranger.",
        descriptionEn:
          'One hour of traditional Moroccan hammam in an authentic setting. Includes black soap, kessa-glove scrub and an orange-flower-water rinse.',
        descriptionAr:
          'ساعة من الحمّام المغربي التقليدي في فضاء أصيل. يشمل الصابون الأسود والتقشير بكيس الكسة والشطف بماء الزهر.',
        descriptionEs:
          'Una hora de hammam tradicional marroquí en un entorno auténtico. Incluye jabón negro, exfoliación con guante kessa y enjuague con agua de azahar.',
        category: 'wellness',
        price: 45,
        ourMargin: 12,
        durationMin: 60,
        heroImage: STOCK.hammam,
      },
      {
        slug: 'tour-medina-prive',
        nameFr: 'Tour privé de la Médina',
        nameEn: 'Private Medina tour',
        nameAr: 'جولة خاصة في المدينة العتيقة',
        nameEs: 'Tour privado de la Medina',
        descriptionFr:
          "Trois heures avec un guide officiel francophone (ou anglophone, hispanophone, arabophone). Souks, monuments, dégustation de pâtisseries marocaines.",
        descriptionEn:
          'Three hours with an official guide (French, English, Spanish or Arabic). Souks, monuments, Moroccan pastry tasting.',
        descriptionAr:
          'ثلاث ساعات مع مرشد رسمي (بالفرنسية أو الإنجليزية أو الإسبانية أو العربية). أسواق ومعالم وتذوق للحلويات المغربية.',
        descriptionEs:
          'Tres horas con un guía oficial (francés, inglés, español o árabe). Zocos, monumentos, degustación de pastelería marroquí.',
        category: 'tour',
        price: 70,
        ourMargin: 18,
        durationMin: 180,
        heroImage: STOCK.tour,
      },
      {
        slug: 'transfert-aeroport-prive',
        nameFr: 'Transfert privé aéroport',
        nameEn: 'Private airport transfer',
        nameAr: 'نقل خاص من/إلى المطار',
        nameEs: 'Traslado privado al aeropuerto',
        descriptionFr:
          "Berline climatisée avec chauffeur entre l'aéroport Menara et votre riad. Bouteille d'eau et serviette fraîche offertes à l'arrivée.",
        descriptionEn:
          "An air-conditioned saloon with a driver between Menara airport and your riad. Complimentary water and a cool towel on arrival.",
        descriptionAr:
          'سيارة سيدان مكيفة مع سائق بين مطار المنارة ورياضك. عند الوصول، نقدم لك زجاجة ماء ومنشفة باردة.',
        descriptionEs:
          'Sedán climatizado con conductor entre el aeropuerto Menara y su riad. Agua y toalla fresca de bienvenida al llegar.',
        category: 'transfer',
        price: 25,
        ourMargin: 8,
        durationMin: 25,
        heroImage: STOCK.transfer,
      },
    ],
  });
  console.log('  ✓ 3 experiences');

  // ──────────────── Operational SOPs ────────────────
  await prisma.operationalSop.createMany({
    data: [
      {
        scenarioKey: 'guest_inquiry_availability',
        scenarioFr: 'Demande de disponibilité (WhatsApp)',
        scenarioEn: 'Guest availability inquiry (WhatsApp)',
        stepsJson: [
          { step: 1, action: 'Auto-reply within 2 minutes via Wati template', tool: 'Wati.io' },
          { step: 2, action: 'Check Beds24 calendar', tool: 'Beds24' },
          { step: 3, action: 'Reply with pricing breakdown', sla: '< 1 hour' },
        ],
      },
      {
        scenarioKey: 'guest_complaint_room_issue',
        scenarioFr: 'Plainte hôte sur un problème en chambre',
        scenarioEn: 'Guest complaint about a room issue',
        stepsJson: [
          { step: 1, action: 'Acknowledge complaint within 30 min via WhatsApp' },
          { step: 2, action: 'Escalate to owner / on-call manager', sla: '< 1 hour' },
          { step: 3, action: 'Use buffer fund for compensation if needed', cap: '€100/incident' },
          { step: 4, action: 'Log incident in admin dashboard with quality flag' },
        ],
      },
    ],
  });
  console.log('  ✓ 2 operational SOPs');

  // ──────────────── RAG knowledge base — FAQ in 4 languages ────────────────
  type FaqEntry = {
    title: string;
    content: string;
    contentType: ChatbotContentType;
    sourceId?: string;
  };

  // Each entry mirrors content across the 4 locales.
  const faqs: { fr: FaqEntry; en: FaqEntry; ar: FaqEntry; es: FaqEntry }[] = [
    {
      fr: { title: 'Heures de check-in et check-out', content: "Le check-in se fait à partir de 14h et le check-out avant 11h. Un check-in tardif (jusqu'à 22h) est possible avec préavis. Bagages stockés gratuitement avant 14h ou après 11h.", contentType: ChatbotContentType.policy },
      en: { title: 'Check-in and check-out times', content: 'Check-in is from 2 pm and check-out before 11 am. Late check-in is possible until 10 pm with notice. Free luggage storage before 2 pm or after 11 am.', contentType: ChatbotContentType.policy },
      ar: { title: 'مواعيد الوصول والمغادرة', content: 'الدخول من الساعة الثانية بعد الظهر، والمغادرة قبل الحادية عشرة صباحاً. الوصول المتأخر ممكن حتى العاشرة ليلاً مع إشعار مسبق. تخزين الأمتعة مجاني قبل الثانية بعد الظهر وبعد الحادية عشرة صباحاً.', contentType: ChatbotContentType.policy },
      es: { title: 'Horarios de check-in y check-out', content: 'El check-in es a partir de las 14:00 y el check-out antes de las 11:00. Es posible un check-in tardío hasta las 22:00 avisando. Almacenamiento de equipaje gratuito antes de las 14:00 o después de las 11:00.', contentType: ChatbotContentType.policy },
    },
    {
      fr: { title: 'Politique d\'annulation', content: "Annulation gratuite jusqu'à 7 jours avant l'arrivée. Au-delà, 30 % du séjour reste dû. En cas de no-show, la totalité est conservée.", contentType: ChatbotContentType.policy },
      en: { title: 'Cancellation policy', content: 'Free cancellation up to 7 days before arrival. After that, 30 % of the stay remains due. In case of no-show, the full amount is retained.', contentType: ChatbotContentType.policy },
      ar: { title: 'سياسة الإلغاء', content: 'الإلغاء مجاني حتى سبعة أيام قبل الوصول. بعد ذلك، يُستحق ثلاثون بالمئة من قيمة الإقامة. في حال عدم الحضور تُحتجز القيمة كاملة.', contentType: ChatbotContentType.policy },
      es: { title: 'Política de cancelación', content: 'Cancelación gratuita hasta 7 días antes de la llegada. Pasado ese plazo, se retiene el 30 % de la estancia. En caso de no presentarse, se retiene la totalidad.', contentType: ChatbotContentType.policy },
    },
    {
      fr: { title: 'Moyens de paiement', content: 'Nous acceptons toutes les cartes Visa et Mastercard via Stripe. Un acompte de 30 % est demandé à la réservation, le solde 7 jours avant l\'arrivée. Paiements en EUR, USD et MAD acceptés.', contentType: ChatbotContentType.policy },
      en: { title: 'Payment methods', content: 'We accept all Visa and Mastercard cards via Stripe. A 30 % deposit is required at booking; the balance is due 7 days before arrival. Payments in EUR, USD and MAD accepted.', contentType: ChatbotContentType.policy },
      ar: { title: 'وسائل الدفع', content: 'نقبل جميع بطاقات فيزا وماستركارد عبر سترايب. يُطلب دفع 30 بالمئة عند الحجز ودفع الرصيد سبعة أيام قبل الوصول. الدفع متاح بالأورو والدولار والدرهم.', contentType: ChatbotContentType.policy },
      es: { title: 'Métodos de pago', content: 'Aceptamos todas las tarjetas Visa y Mastercard a través de Stripe. Se requiere un depósito del 30 % al reservar y el saldo 7 días antes de la llegada. Pagos en EUR, USD y MAD aceptados.', contentType: ChatbotContentType.policy },
    },
    {
      fr: { title: 'Transfert aéroport', content: "Nous organisons un transfert privé climatisé entre l'aéroport Menara et votre riad pour 25 €. Réservez via WhatsApp 24h avant l'arrivée.", contentType: ChatbotContentType.experience },
      en: { title: 'Airport transfer', content: 'We arrange a private air-conditioned transfer between Menara airport and your riad for €25. Book via WhatsApp 24 hours before arrival.', contentType: ChatbotContentType.experience },
      ar: { title: 'النقل من المطار', content: 'نُنظِّم لكم نقلاً خاصاً مكيفاً بين مطار المنارة ورياضكم بسعر 25 أورو. احجزوا عبر واتساب قبل الوصول بأربع وعشرين ساعة.', contentType: ChatbotContentType.experience },
      es: { title: 'Traslado al aeropuerto', content: 'Organizamos un traslado privado climatizado entre el aeropuerto Menara y su riad por 25 €. Reserve por WhatsApp 24 h antes de la llegada.', contentType: ChatbotContentType.experience },
    },
    {
      fr: { title: 'Politique enfants', content: "Les enfants sont les bienvenus dans tous nos riads. Le Riad Palmeraie est particulièrement adapté aux familles : grande piscine, jardin sécurisé, lits gigognes pour 0 €/nuit.", contentType: ChatbotContentType.policy },
      en: { title: 'Children policy', content: 'Children are welcome in all our riads. Riad Palmeraie is particularly family-friendly: big pool, secure garden, free trundle beds.', contentType: ChatbotContentType.policy },
      ar: { title: 'سياسة الأطفال', content: 'نُرحب بالأطفال في كل رياضاتنا. رياض النخيل ملائم بشكل خاص للعائلات: مسبح كبير، حديقة آمنة، أسرّة منزلقة مجانية.', contentType: ChatbotContentType.policy },
      es: { title: 'Política para niños', content: 'Los niños son bienvenidos en todos nuestros riads. El Riad Palmeraie es particularmente adecuado para familias: gran piscina, jardín seguro, camas nido gratis.', contentType: ChatbotContentType.policy },
    },
    {
      fr: { title: 'Wifi et air conditionné', content: 'Tous nos riads disposent du wifi haut débit et de l\'air conditionné dans toutes les chambres. Pas de supplément.', contentType: ChatbotContentType.faq },
      en: { title: 'Wi-Fi and air conditioning', content: 'All our riads offer high-speed Wi-Fi and air conditioning in every room. No extra charge.', contentType: ChatbotContentType.faq },
      ar: { title: 'الإنترنت ومكيف الهواء', content: 'كل رياضاتنا توفر إنترنت عالي السرعة ومكيفاً في جميع الغرف، دون رسوم إضافية.', contentType: ChatbotContentType.faq },
      es: { title: 'Wi-Fi y aire acondicionado', content: 'Todos nuestros riads ofrecen Wi-Fi de alta velocidad y aire acondicionado en cada habitación, sin coste adicional.', contentType: ChatbotContentType.faq },
    },
    {
      fr: { title: 'Petit-déjeuner', content: 'Petit-déjeuner marocain inclus dans tous nos riads : msemen, baghrir, pancakes, oeufs, fruits frais, jus d\'orange pressé, thé à la menthe et café.', contentType: ChatbotContentType.faq },
      en: { title: 'Breakfast', content: 'Moroccan breakfast included in all our riads: msemen, baghrir, pancakes, eggs, fresh fruit, freshly-squeezed orange juice, mint tea and coffee.', contentType: ChatbotContentType.faq },
      ar: { title: 'الفطور', content: 'فطور مغربي مشمول في كل رياضاتنا: مسمن، بغرير، فطائر، بيض، فواكه طازجة، عصير برتقال طازج، أتاي بالنعناع وقهوة.', contentType: ChatbotContentType.faq },
      es: { title: 'Desayuno', content: 'Desayuno marroquí incluido en todos nuestros riads: msemen, baghrir, tortitas, huevos, fruta fresca, zumo de naranja exprimido, té a la menta y café.', contentType: ChatbotContentType.faq },
    },
    {
      fr: { title: 'Comment réserver', content: 'Trois moyens : (1) WhatsApp +212 600 000 000 — réponse en moins d\'une heure ; (2) chatbot IA sur ce site ; (3) email reservations@topriadsmarrakech.com.', contentType: ChatbotContentType.faq },
      en: { title: 'How to book', content: 'Three options: (1) WhatsApp +212 600 000 000 — reply within an hour; (2) the AI chatbot on this site; (3) email reservations@topriadsmarrakech.com.', contentType: ChatbotContentType.faq },
      ar: { title: 'كيفية الحجز', content: 'ثلاث طرق: (1) واتساب على الرقم 212 600 000 000+ — الرد خلال أقل من ساعة؛ (2) المساعد الذكي على هذا الموقع؛ (3) البريد reservations@topriadsmarrakech.com.', contentType: ChatbotContentType.faq },
      es: { title: 'Cómo reservar', content: 'Tres opciones: (1) WhatsApp +212 600 000 000 — respuesta en menos de una hora; (2) el chatbot de IA de este sitio; (3) email reservations@topriadsmarrakech.com.', contentType: ChatbotContentType.faq },
    },
  ];

  for (const faq of faqs) {
    await prisma.chatbotKnowledge.create({ data: { ...faq.fr, locale: Locale.fr } });
    await prisma.chatbotKnowledge.create({ data: { ...faq.en, locale: Locale.en } });
    await prisma.chatbotKnowledge.create({ data: { ...faq.ar, locale: Locale.ar } });
    await prisma.chatbotKnowledge.create({ data: { ...faq.es, locale: Locale.es } });
  }
  console.log(`  ✓ ${faqs.length * 4} chatbot knowledge entries`);

  console.log('🌱  Seed complete.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
