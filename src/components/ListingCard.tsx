import type { Listing } from '../types';
import { formatMileage, formatNis, getCloseValuationBadge } from '../utils';

interface ListingCardProps {
  listing: Listing;
  onOpen: () => void;
  valuationHint?: number;
}

export function ListingCard({ listing, onOpen, valuationHint = 0 }: ListingCardProps) {
  const badge = valuationHint ? getCloseValuationBadge(listing.price, valuationHint) : '';

  return (
    <button type="button" className="listing-card" onClick={onOpen}>
      <div className="listing-card__image">
        <img src={listing.imageId} alt={`${listing.make} ${listing.model}`} />
        {badge ? <span className="badge">{badge}</span> : null}
      </div>
      <div className="listing-card__body">
        <div className="listing-card__title">
          <h3>
            {listing.make} {listing.model}
          </h3>
          <strong>{formatNis(listing.price)}</strong>
        </div>
        <p className="muted">
          {listing.year} · {formatMileage(listing.mileage)} · {listing.location}
        </p>
      </div>
    </button>
  );
}
