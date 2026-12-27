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

export interface QuoteRequest {
  id: string;
  title: string;
  category: string;
  budget: number;
  city: string;
  createdAt: string;
  quoteCount: number;
}

export interface CreateQuoteRequestPayload {
  title: string;
  category: string;
  budget: number;
  city: string;
}

export const CATEGORY_OPTIONS = SERVICE_CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

export const CITY_OPTIONS = UAE_CITIES.map((city) => ({
  value: city,
  label: city,
}));
