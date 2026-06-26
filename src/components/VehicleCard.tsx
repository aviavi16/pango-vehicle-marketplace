import type { Vehicle } from '../types';
import { formatMileage, formatNis, formatPlate } from '../utils';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect?: () => void;
}

export function VehicleCard({ vehicle, onSelect }: VehicleCardProps) {
  return (
    <section className="card vehicle-card">
      <div className="vehicle-card__header">
        <div>
          <div className="eyebrow">הרכב שלך</div>
          <h2>
            {vehicle.make} {vehicle.model}
          </h2>
        </div>
        <span className="pill" dir="ltr">
          {formatPlate(vehicle.plate)}
        </span>
      </div>
      <dl className="spec-grid">
        <div>
          <dt>שנה</dt>
          <dd>{vehicle.year}</dd>
        </div>
        <div>
          <dt>מנוע</dt>
          <dd>{vehicle.engine}</dd>
        </div>
        <div>
          <dt>בעלות</dt>
          <dd>{vehicle.ownership} יד</dd>
        </div>
        <div>
          <dt>קילומטראז'</dt>
          <dd>{formatMileage(vehicle.mileage)}</dd>
        </div>
      </dl>
      <div className="valuation-strip">
        <span>שווי מוערך</span>
        <strong>{formatNis(vehicle.valuation.marketValue)}</strong>
      </div>
      {onSelect ? (
        <button type="button" className="primary-button" onClick={onSelect}>
          בדיקת שווי רכב
        </button>
      ) : null}
    </section>
  );
}
