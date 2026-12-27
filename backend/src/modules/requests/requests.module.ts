import { Module } from '@nestjs/common';
import { RequestsController } from './controllers/requests.controller';
import { RequestsRepository } from './repositories/requests.repository';
import { RequestsService } from './services/requests.service';

@Module({
  controllers: [RequestsController],
  providers: [RequestsService, RequestsRepository],
  exports: [RequestsService],
})
export class RequestsModule {}
