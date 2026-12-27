import { Transform, Type } from 'class-transformer';
import {
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  MinLength,
} from 'class-validator';
import {
  REQUEST_VALIDATION_LIMITS,
  SERVICE_CATEGORIES,
  UAE_CITIES,
} from '../../../common/constants/app.constants';

export class CreateRequestDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Title must be text.' })
  @IsNotEmpty({ message: 'Title is required.' })
  @MinLength(REQUEST_VALIDATION_LIMITS.TITLE_MIN_LENGTH, {
    message: `Title must be at least ${REQUEST_VALIDATION_LIMITS.TITLE_MIN_LENGTH} characters.`,
  })
  @MaxLength(REQUEST_VALIDATION_LIMITS.TITLE_MAX_LENGTH, {
    message: `Title cannot exceed ${REQUEST_VALIDATION_LIMITS.TITLE_MAX_LENGTH} characters.`,
  })
  title: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Category must be text.' })
  @IsNotEmpty({ message: 'Category is required.' })
  @IsIn(SERVICE_CATEGORIES, {
    message: `Category must be one of: ${SERVICE_CATEGORIES.join(', ')}.`,
  })
  category: string;

  @Type(() => Number)
  @IsNumber(
    { allowNaN: false, allowInfinity: false, maxDecimalPlaces: 2 },
    { message: 'Budget must be a valid AED amount with up to 2 decimal places.' },
  )
  @IsPositive({ message: 'Budget must be greater than 0 AED.' })
  @Max(REQUEST_VALIDATION_LIMITS.BUDGET_MAX, {
    message: `Budget cannot exceed ${REQUEST_VALIDATION_LIMITS.BUDGET_MAX.toLocaleString('en-AE')} AED.`,
  })
  budget: number;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'City must be text.' })
  @IsNotEmpty({ message: 'City is required.' })
  @IsIn(UAE_CITIES, {
    message: `City must be a valid UAE location: ${UAE_CITIES.join(', ')}.`,
  })
  city: string;
}
