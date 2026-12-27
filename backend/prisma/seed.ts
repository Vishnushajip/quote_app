import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

interface SeedRequestData {
  id: string;
  title: string;
  category: string;
  budget: string;
  city: string;
  daysAgo: number;
  quotes: string[];
}

const SEED_REQUESTS: SeedRequestData[] = [
  {
    id: 'seed_req_01',
    title: 'Split AC servicing and duct sanitization for 3BR villa',
    category: 'Home Maintenance',
    budget: '1850.00',
    city: 'Dubai',
    daysAgo: 1,
    quotes: ['1650.00', '1790.00', '1920.00'],
  },
  {
    id: 'seed_req_02',
    title: 'Deep move-in cleaning for 2BR apartment in Marina',
    category: 'Cleaning',
    budget: '950.00',
    city: 'Dubai',
    daysAgo: 2,
    quotes: ['850.00', '920.00'],
  },
  {
    id: 'seed_req_03',
    title: 'Replace leaking kitchen mixer tap and under-sink trap',
    category: 'Plumbing',
    budget: '650.00',
    city: 'Abu Dhabi',
    daysAgo: 2,
    quotes: ['580.00'],
  },
  {
    id: 'seed_req_04',
    title: 'Install EV home charger with dedicated breaker circuit',
    category: 'Electrical',
    budget: '4200.00',
    city: 'Dubai',
    daysAgo: 3,
    quotes: ['3950.00', '4100.00', '4450.00', '3890.00'],
  },
  {
    id: 'seed_req_05',
    title: 'Build bilingual booking website for boutique dental clinic',
    category: 'Web Development',
    budget: '18500.00',
    city: 'Dubai',
    daysAgo: 4,
    quotes: ['17200.00', '19500.00', '16800.00'],
  },
  {
    id: 'seed_req_06',
    title: 'Local relocation for 1BR apartment from Al Nahda to JLT',
    category: 'Moving Services',
    budget: '1600.00',
    city: 'Sharjah',
    daysAgo: 4,
    quotes: ['1450.00', '1590.00'],
  },
  {
    id: 'seed_req_07',
    title: 'Modern majlis layout and lighting design for family villa',
    category: 'Interior Design',
    budget: '28000.00',
    city: 'Abu Dhabi',
    daysAgo: 5,
    quotes: ['26500.00', '29800.00'],
  },
  {
    id: 'seed_req_08',
    title: 'Waterproof balcony tiles and re-grout shower enclosure',
    category: 'Home Maintenance',
    budget: '2400.00',
    city: 'Sharjah',
    daysAgo: 6,
    quotes: [],
  },
  {
    id: 'seed_req_09',
    title: 'Post-renovation dust removal and window polishing',
    category: 'Cleaning',
    budget: '1400.00',
    city: 'Abu Dhabi',
    daysAgo: 6,
    quotes: ['1320.00'],
  },
  {
    id: 'seed_req_10',
    title: 'Fix low water pressure and flush solar water heater tank',
    category: 'Plumbing',
    budget: '1150.00',
    city: 'Ajman',
    daysAgo: 7,
    quotes: [],
  },
  {
    id: 'seed_req_11',
    title: 'Upgrade distribution board and add surge protection',
    category: 'Electrical',
    budget: '2950.00',
    city: 'Sharjah',
    daysAgo: 8,
    quotes: ['2800.00', '3100.00'],
  },
  {
    id: 'seed_req_12',
    title: 'E-commerce storefront migration with UAE payment gateway',
    category: 'Web Development',
    budget: '24000.00',
    city: 'Abu Dhabi',
    daysAgo: 9,
    quotes: ['22500.00', '24900.00', '23200.00'],
  },
  {
    id: 'seed_req_13',
    title: 'Office desk disassembly, packing, and move to Business Bay',
    category: 'Moving Services',
    budget: '5400.00',
    city: 'Dubai',
    daysAgo: 10,
    quotes: ['4950.00'],
  },
  {
    id: 'seed_req_14',
    title: 'Custom wardrobe and home office joinery for spare bedroom',
    category: 'Interior Design',
    budget: '14500.00',
    city: 'Dubai',
    daysAgo: 11,
    quotes: ['13800.00', '14900.00', '15200.00'],
  },
  {
    id: 'seed_req_15',
    title: 'Repaint exterior villa gate and treat minor wall cracks',
    category: 'Home Maintenance',
    budget: '3200.00',
    city: 'Ajman',
    daysAgo: 12,
    quotes: ['2950.00'],
  },
  {
    id: 'seed_req_16',
    title: 'Weekly office cleaning contract for 20-person studio',
    category: 'Cleaning',
    budget: '2600.00',
    city: 'Dubai',
    daysAgo: 13,
    quotes: ['2400.00', '2550.00', '2750.00'],
  },
  {
    id: 'seed_req_17',
    title: 'Install smart water leak shutoff valve on main line',
    category: 'Plumbing',
    budget: '2100.00',
    city: 'Dubai',
    daysAgo: 14,
    quotes: ['1950.00', '2250.00'],
  },
  {
    id: 'seed_req_18',
    title: 'Outdoor garden pathway LED lighting installation',
    category: 'Electrical',
    budget: '3600.00',
    city: 'Abu Dhabi',
    daysAgo: 15,
    quotes: [],
  },
  {
    id: 'seed_req_19',
    title: 'Custom internal dashboard for fleet maintenance tracking',
    category: 'Web Development',
    budget: '32000.00',
    city: 'Sharjah',
    daysAgo: 16,
    quotes: ['29500.00'],
  },
  {
    id: 'seed_req_20',
    title: 'Packing and inter-emirate villa move to Al Zahia',
    category: 'Moving Services',
    budget: '4800.00',
    city: 'Ajman',
    daysAgo: 17,
    quotes: ['4500.00', '4750.00', '5100.00'],
  },
  {
    id: 'seed_req_21',
    title: 'Minimalist café counter and seating concept design',
    category: 'Interior Design',
    budget: '19500.00',
    city: 'Sharjah',
    daysAgo: 18,
    quotes: [],
  },
];

async function main(): Promise<void> {
  const now = Date.now();

  for (const item of SEED_REQUESTS) {
    const createdAt = new Date(now - item.daysAgo * 24 * 60 * 60 * 1000);

    await prisma.request.upsert({
      where: { id: item.id },
      update: {
        title: item.title,
        category: item.category,
        budget: new Prisma.Decimal(item.budget),
        city: item.city,
      },
      create: {
        id: item.id,
        title: item.title,
        category: item.category,
        budget: new Prisma.Decimal(item.budget),
        city: item.city,
        createdAt,
      },
    });

    for (let i = 0; i < item.quotes.length; i++) {
      const quoteId = `${item.id}_q${i + 1}`;
      const quoteCreatedAt = new Date(
        createdAt.getTime() + (i + 1) * 4 * 60 * 60 * 1000,
      );

      await prisma.quote.upsert({
        where: { id: quoteId },
        update: {
          amount: new Prisma.Decimal(item.quotes[i]),
        },
        create: {
          id: quoteId,
          requestId: item.id,
          amount: new Prisma.Decimal(item.quotes[i]),
          createdAt: quoteCreatedAt,
        },
      });
    }
  }

  console.log(`Seeded ${SEED_REQUESTS.length} quote requests safely.`);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
