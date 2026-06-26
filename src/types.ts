export type ScreenKey = 'vehicles' | 'valuation' | 'create' | 'market' | 'listing' | 'demo';

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  engine: string;
  ownership: number;
  mileage: number;
  valuation: Valuation;
}

export interface Valuation {
  marketValue: number;
  suggestedPrice: number;
  note: string;
  updatedAt: string;
}

export interface Seller {
  name: string;
  phone: string;
  city: string;
}

export interface Listing {
  id: string;
  vehicleId: string;
  make: string;
  model: string;
  year: number;
  mileage: number;
  price: number;
  location: string;
  condition: string;
  accidents: string;
  testValidity: string;
  description: string;
  seller: Seller;
  imageId: string;
  createdAt: string;
}

export interface ListingFilters {
  search: string;
  make: string;
  price: string;
  year: string;
  location: string;
}
