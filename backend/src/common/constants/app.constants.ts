export const SERVICE_CATEGORIES = [
  'Home Maintenance',
  'Cleaning',
  'Plumbing',
  'Electrical',
  'Web Development',
  'Moving Services',
  'Interior Design',
] as const;

export const UAE_CITIES = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];
export type UaeCity = (typeof UAE_CITIES)[number];

export const REQUEST_VALIDATION_LIMITS = {
  TITLE_MIN_LENGTH: 5,
  TITLE_MAX_LENGTH: 120,
  CATEGORY_MAX_LENGTH: 60,
  CITY_MAX_LENGTH: 60,
  BUDGET_MIN: 1,
  BUDGET_MAX: 10_000_000,
} as const;
