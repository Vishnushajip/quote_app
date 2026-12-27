import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../../infrastructure/database/prisma.service';
import { CreateRequestDto } from '../dto/create-request.dto';

export interface RequestWithQuoteCountRecord {
  id: string;
  title: string;
  category: string;
  budget: Prisma.Decimal;
  city: string;
  createdAt: Date;
  _count: {
    quotes: number;
  };
}

const REQUEST_SELECT_WITH_COUNT = {
  id: true,
  title: true,
  category: true,
  budget: true,
  city: true,
  createdAt: true,
  _count: {
    select: {
      quotes: true,
    },
  },
} satisfies Prisma.RequestSelect;

@Injectable()
export class RequestsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateRequestDto): Promise<RequestWithQuoteCountRecord> {
    return this.prisma.request.create({
      data: {
        title: dto.title,
        category: dto.category,
        budget: new Prisma.Decimal(dto.budget.toFixed(2)),
        city: dto.city,
      },
      select: REQUEST_SELECT_WITH_COUNT,
    });
  }

  async findAll(category?: string): Promise<RequestWithQuoteCountRecord[]> {
    const where: Prisma.RequestWhereInput = category
      ? {
          category: {
            equals: category,
            mode: 'insensitive',
          },
        }
      : {};

    return this.prisma.request.findMany({
      where,
      select: REQUEST_SELECT_WITH_COUNT,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    });
  }
}
