import type { ListingFilters } from '../types';

interface FilterBarProps {
  filters: ListingFilters;
  makes: string[];
  priceRanges: string[];
  years: string[];
  locations: string[];
  onChange: (filters: ListingFilters) => void;
}

export function FilterBar({ filters, makes, priceRanges, years, locations, onChange }: FilterBarProps) {
  return (
    <section className="filter-bar card">
      <input
        className="input"
        value={filters.search}
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
        placeholder="חיפוש דגם, עיר או שם..."
      />
      <div className="filter-grid">
        <select value={filters.make} onChange={(event) => onChange({ ...filters, make: event.target.value })}>
          {makes.map((make) => (
            <option key={make}>{make}</option>
          ))}
        </select>
        <select value={filters.price} onChange={(event) => onChange({ ...filters, price: event.target.value })}>
          {priceRanges.map((price) => (
            <option key={price}>{price}</option>
          ))}
        </select>
        <select value={filters.year} onChange={(event) => onChange({ ...filters, year: event.target.value })}>
          {years.map((year) => (
            <option key={year}>{year}</option>
          ))}
        </select>
        <select
          value={filters.location}
          onChange={(event) => onChange({ ...filters, location: event.target.value })}
        >
          {locations.map((location) => (
            <option key={location}>{location}</option>
          ))}
        </select>
      </div>
    </section>
  );
}
