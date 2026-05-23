const sequelize = require('../config/database');
const { Property } = require('../models');

const houseImages = [
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1605146768851-eda79da39897?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600563438938-a9a27216b0d1?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687645-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600047509356-e9530f1f8f68?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607688960-e095ff83135f?auto=format&fit=crop&w=1200&q=80',
];

const apartmentImages = [
  'https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1502005097973-6a7082348e28?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1486304873000-235643847519?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
];

let h = 0;
let a = 0;

const sampleProperties = [
  {
    name: 'Penthouse Vue Méditerranée',
    city: 'Nice',
    type: 'apartment',
    status: 'for_sale',
    price: 895000,
    rooms: 4,
    surface: 180,
    dpe: 'A',
    description: 'Spectaculaire penthouse avec terrasse de 120m².',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
      apartmentImages[a++],
      apartmentImages[a++],
    ],
  },
  {
    name: 'Studio Meublé Promenade',
    city: 'Nice',
    type: 'apartment',
    status: 'for_rent',
    price: 950,
    rooms: 1,
    surface: 42,
    dpe: 'C',
    description: 'Studio moderne à 50m de la plage.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
      apartmentImages[a++],
    ],
  },
  {
    name: 'Villa Méditerranée de Prestige',
    city: 'Cannes',
    type: 'house',
    status: 'for_sale',
    price: 1450000,
    rooms: 6,
    surface: 350,
    dpe: 'A',
    description: 'Villa avec piscine privée.',
    coverImage: houseImages[h++],
    images: [
      houseImages[h++],
      houseImages[h++],
      houseImages[h++],
    ],
  },
  {
    name: 'T3 Avec Balcon Cannes',
    city: 'Cannes',
    type: 'apartment',
    status: 'for_rent',
    price: 1200,
    rooms: 3,
    surface: 85,
    dpe: 'B',
    description: 'T3 moderne lumineux.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
      apartmentImages[a++],
    ],
  },
  {
    name: 'Villa Contemporaine Architecte',
    city: 'Mougins',
    type: 'house',
    status: 'for_sale',
    price: 1800000,
    rooms: 7,
    surface: 420,
    dpe: 'A',
    description: 'Villa d’architecte ultra moderne.',
    coverImage: houseImages[h++],
    images: [
      houseImages[h++],
      houseImages[h++],
    ],
  },
  {
    name: 'Appartement Haussmannien Luxe - Marais',
    city: 'Paris',
    type: 'apartment',
    status: 'for_sale',
    price: 695000,
    rooms: 3,
    surface: 105,
    dpe: 'C',
    description: 'Appartement Haussmannien.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
      apartmentImages[a++],
    ],
  },
  {
    name: 'Loft Industriel République',
    city: 'Paris',
    type: 'apartment',
    status: 'for_sale',
    price: 425000,
    rooms: 2,
    surface: 140,
    dpe: 'D',
    description: 'Loft avec verrière.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
      apartmentImages[a++],
    ],
  },
  {
    name: 'Studio Étudiant 5ème Arrondissement',
    city: 'Paris',
    type: 'apartment',
    status: 'for_rent',
    price: 550,
    rooms: 1,
    surface: 28,
    dpe: 'E',
    description: 'Studio étudiant.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
    ],
  },
  {
    name: 'T2 Montmartre avec Terrasse',
    city: 'Paris',
    type: 'apartment',
    status: 'for_rent',
    price: 850,
    rooms: 2,
    surface: 65,
    dpe: 'D',
    description: 'T2 avec terrasse.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
      apartmentImages[a++],
    ],
  },
  {
    name: 'Villa Vieux Lyon avec Jardin',
    city: 'Lyon',
    type: 'house',
    status: 'for_sale',
    price: 485000,
    rooms: 5,
    surface: 220,
    dpe: 'C',
    description: 'Maison de maître.',
    coverImage: houseImages[h++],
    images: [
      houseImages[h++],
      houseImages[h++],
    ],
  },
  {
    name: 'T3 Centre Part-Dieu',
    city: 'Lyon',
    type: 'apartment',
    status: 'for_rent',
    price: 720,
    rooms: 3,
    surface: 78,
    dpe: 'B',
    description: 'Quartier affaires.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
      apartmentImages[a++],
    ],
  },
  {
    name: 'Studio Presqu’île Vieux Port',
    city: 'Lyon',
    type: 'apartment',
    status: 'for_rent',
    price: 480,
    rooms: 1,
    surface: 35,
    dpe: 'C',
    description: 'Studio cosy.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
    ],
  },
  {
    name: 'Hôtel Particulier Chartrons',
    city: 'Bordeaux',
    type: 'house',
    status: 'for_sale',
    price: 575000,
    rooms: 6,
    surface: 280,
    dpe: 'D',
    description: 'Hôtel particulier.',
    coverImage: houseImages[h++],
    images: [
      houseImages[h++],
      houseImages[h++],
    ],
  },
  {
    name: 'Loft Moderne Centre Historique',
    city: 'Bordeaux',
    type: 'apartment',
    status: 'for_sale',
    price: 395000,
    rooms: 2,
    surface: 130,
    dpe: 'C',
    description: 'Loft rénové.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
      apartmentImages[a++],
    ],
  },
  {
    name: 'T2 Meublé Quartier Saint-Michel',
    city: 'Bordeaux',
    type: 'apartment',
    status: 'for_rent',
    price: 680,
    rooms: 2,
    surface: 60,
    dpe: 'C',
    description: 'T2 meublé.',
    coverImage: apartmentImages[a++],
    images: [
      apartmentImages[a++],
    ],
  },
  {
    name: 'Maison Périgourdine Rénovée',
    city: 'Dordogne',
    type: 'house',
    status: 'for_sale',
    price: 325000,
    rooms: 4,
    surface: 180,
    dpe: 'D',
    description: 'Maison en pierre.',
    coverImage: houseImages[h++],
    images: [
      houseImages[h++],
      houseImages[h++],
    ],
  },
  {
    name: 'Gîte de Vacances Périgourdine',
    city: 'Dordogne',
    type: 'house',
    status: 'for_rent',
    price: 1200,
    rooms: 5,
    surface: 200,
    dpe: 'C',
    description: 'Gîte rural.',
    coverImage: houseImages[h++],
    images: [
      houseImages[h++],
      houseImages[h++],
    ],
  },
  {
    name: 'Villa Contemporaine Périphérie',
    city: 'Toulouse',
    type: 'house',
    status: 'for_sale',
    price: 425000,
    rooms: 4,
    surface: 160,
    dpe: 'B',
    description: 'Villa piscine.',
    coverImage: houseImages[h++],
    images: [
      houseImages[h++],
      houseImages[h++],
    ],
  },
];

const seedDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connexion établie');

    await sequelize.sync({ force: true });
    console.log('Base de données réinitialisée');

    await Property.bulkCreate(sampleProperties);
    console.log(`${sampleProperties.length} biens immobiliers créés avec succès!\n`);

    // Statistiques
    console.log(' Statistiques du jeu de données:');
    console.log(`   - Total: ${sampleProperties.length} biens`);
    
    const forSale = sampleProperties.filter(p => p.status === 'for_sale').length;
    const forRent = sampleProperties.filter(p => p.status === 'for_rent').length;
    console.log(`   - À vendre: ${forSale}`);
    console.log(`   - À louer: ${forRent}`);
    
    const houses = sampleProperties.filter(p => p.type === 'house').length;
    const apartments = sampleProperties.filter(p => p.type === 'apartment').length;
    console.log(`   - Maisons: ${houses}`);
    console.log(`   - Appartements: ${apartments}`);
    
    const avgPrice = (sampleProperties.reduce((sum, p) => sum + p.price, 0) / sampleProperties.length).toFixed(0);
    console.log(`   - Prix moyen: ${avgPrice}€`);
    
    const cities = [...new Set(sampleProperties.map(p => p.city))];
    console.log(`   - Villes: ${cities.join(', ')}`);

    process.exit(0);
  } catch (error) {
    console.error('✗ Erreur:', error);
    process.exit(1);
  }
};

seedDatabase();
