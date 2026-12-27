import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
} from '@nestjs/common';
import { CreateRequestDto } from '../dto/create-request.dto';
import { GetRequestsQueryDto } from '../dto/get-requests-query.dto';
import { RequestsService } from '../services/requests.service';
import { QuoteRequestItem } from '../types/request.types';

@Controller('requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateRequestDto): Promise<QuoteRequestItem> {
    return this.requestsService.createRequest(dto);
  }

  @Get()
  async findAll(
    @Query() query: GetRequestsQueryDto,
  ): Promise<QuoteRequestItem[]> {
    return this.requestsService.getRequests(query.category);
  }
}
