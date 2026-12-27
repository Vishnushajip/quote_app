import { Transform } from 'class-transformer';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { REQUEST_VALIDATION_LIMITS } from '../../../common/constants/app.constants';

export class GetRequestsQueryDto {
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Category filter must be text.' })
  @MaxLength(REQUEST_VALIDATION_LIMITS.CATEGORY_MAX_LENGTH, {
    message: `Category filter cannot exceed ${REQUEST_VALIDATION_LIMITS.CATEGORY_MAX_LENGTH} characters.`,
  })
  category?: string;
}
