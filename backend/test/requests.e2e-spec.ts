import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { AllExceptionsFilter } from '../src/common/filters/http-exception.filter';
import { ResponseInterceptor } from '../src/common/interceptors/response.interceptor';
import { PrismaService } from '../src/infrastructure/database/prisma.service';

interface RequestResponseItem {
  id: string;
  title: string;
  category: string;
  budget: number;
  city: string;
  createdAt: string;
  quoteCount: number;
}

describe('Requests API (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const testDbUrl = process.env.TEST_DATABASE_URL;
    if (testDbUrl) {
      process.env.DATABASE_URL = testDbUrl;
    }

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
          enableImplicitConversion: false,
        },
      }),
    );
    app.useGlobalFilters(new AllExceptionsFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());

    await app.init();
    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    await prisma.quote.deleteMany();
    await prisma.request.deleteMany();
  });

  afterAll(async () => {
    await prisma.quote.deleteMany();
    await prisma.request.deleteMany();
    await app.close();
  });

  it('creates a valid quote request and persists it in PostgreSQL', async () => {
    const payload = {
      title: 'Deep cleaning for 2BR apartment in Downtown Dubai',
      category: 'Cleaning',
      budget: 1250.5,
      city: 'Dubai',
    };

    const response = await request(app.getHttpServer())
      .post('/api/requests')
      .send(payload)
      .expect(201);

    expect(response.body.success).toBe(true);
    const created = response.body.data as RequestResponseItem;
    expect(created.id).toBeDefined();
    expect(created.title).toBe(payload.title);
    expect(created.category).toBe(payload.category);
    expect(created.budget).toBe(1250.5);
    expect(created.city).toBe(payload.city);
    expect(created.quoteCount).toBe(0);

    const persisted = await prisma.request.findUnique({
      where: { id: created.id },
    });
    expect(persisted).not.toBeNull();
    expect(Number(persisted?.budget)).toBe(1250.5);
  });

  it('rejects invalid requests with 400 and validation error messages', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/requests')
      .send({
        title: 'Hi',
        category: 'Unknown Category',
        budget: -500,
        city: 'Invalid City',
        unexpectedField: 'should-fail',
      })
      .expect(400);

    expect(response.body.success).toBe(false);
    expect(response.body.statusCode).toBe(400);
    expect(Array.isArray(response.body.errors)).toBe(true);
    expect(response.body.errors.length).toBeGreaterThanOrEqual(4);

    const count = await prisma.request.count();
    expect(count).toBe(0);
  });

  it('filters requests by category and returns accurate quote counts including zero', async () => {
    const reqWithQuotes = await prisma.request.create({
      data: {
        title: 'Install smart home thermostat and wiring check',
        category: 'Electrical',
        budget: new Prisma.Decimal('1900.00'),
        city: 'Abu Dhabi',
        createdAt: new Date('2026-12-20T10:00:00.000Z'),
        quotes: {
          create: [
            { amount: new Prisma.Decimal('1750.00') },
            { amount: new Prisma.Decimal('1890.00') },
          ],
        },
      },
    });

    const reqWithoutQuotes = await prisma.request.create({
      data: {
        title: 'Outdoor pergola lighting installation in garden',
        category: 'Electrical',
        budget: new Prisma.Decimal('3200.00'),
        city: 'Sharjah',
        createdAt: new Date('2026-12-21T10:00:00.000Z'),
      },
    });

    await prisma.request.create({
      data: {
        title: 'Replace kitchen sink drainage pipe and gasket',
        category: 'Plumbing',
        budget: new Prisma.Decimal('750.00'),
        city: 'Dubai',
        createdAt: new Date('2026-12-22T10:00:00.000Z'),
      },
    });

    const filtered = await request(app.getHttpServer())
      .get('/api/requests')
      .query({ category: 'Electrical' })
      .expect(200);

    expect(filtered.body.success).toBe(true);
    const items = filtered.body.data as RequestResponseItem[];
    expect(items).toHaveLength(2);
    expect(items[0].id).toBe(reqWithoutQuotes.id);
    expect(items[0].quoteCount).toBe(0);
    expect(items[1].id).toBe(reqWithQuotes.id);
    expect(items[1].quoteCount).toBe(2);

    const noMatches = await request(app.getHttpServer())
      .get('/api/requests')
      .query({ category: 'Interior Design' })
      .expect(200);

    expect(noMatches.body.success).toBe(true);
    expect(noMatches.body.data).toEqual([]);
  });
});
