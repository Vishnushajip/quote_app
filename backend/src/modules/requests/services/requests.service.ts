import { Injectable } from '@nestjs/common';
import { CreateRequestDto } from '../dto/create-request.dto';
import {
  RequestWithQuoteCountRecord,
  RequestsRepository,
} from '../repositories/requests.repository';
import { QuoteRequestItem } from '../types/request.types';

@Injectable()
export class RequestsService {
  constructor(private readonly requestsRepository: RequestsRepository) {}

  async createRequest(dto: CreateRequestDto): Promise<QuoteRequestItem> {
    const created = await this.requestsRepository.create(dto);
    return this.toResponseItem(created);
  }

  async getRequests(category?: string): Promise<QuoteRequestItem[]> {
    const normalizedCategory =
      category && category.trim().length > 0 && category.toLowerCase() !== 'all'
        ? category.trim()
        : undefined;

    const records = await this.requestsRepository.findAll(normalizedCategory);
    return records.map((record) => this.toResponseItem(record));
  }

  private toResponseItem(
    record: RequestWithQuoteCountRecord,
  ): QuoteRequestItem {
    return {
      id: record.id,
      title: record.title,
      category: record.category,
      budget: Number(record.budget),
      city: record.city,
      createdAt: record.createdAt.toISOString(),
      quoteCount: record._count.quotes,
    };
  }
}
