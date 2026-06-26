import type { Vehicle } from '../types';
import { formatMileage, formatNis, formatPlate } from '../utils';

interface ValuationCardProps {
  vehicle: Vehicle;
  onPrimary: () => void;
  onSecondary: () => void;
}

export function ValuationCard({ vehicle, onPrimary, onSecondary }: ValuationCardProps) {
  return (
    <section className="hero-card">
      <div className="hero-card__title">
        <div className="eyebrow">הערכת שווי הרכב</div>
        <h1>הערכה חכמה שמרגישה חלק מהאפליקציה</h1>
      </div>
      <div className="hero-plate" dir="ltr">
        {formatPlate(vehicle.plate)}
      </div>
      <div className="hero-art">
        <svg viewBox="0 0 560 240" role="img" aria-label="איור רכב">
          <ellipse cx="145" cy="185" rx="42" ry="12" fill="#c4cfdb" />
          <ellipse cx="396" cy="185" rx="42" ry="12" fill="#c4cfdb" />
          <path
            d="M92 161c7-30 29-52 63-56l49-48h99c31 0 55 16 69 42l17 34h36c14 0 25 11 25 25v28c0 9-7 16-16 16h-20c-7 20-25 34-46 34s-39-14-46-34H205c-7 20-25 34-46 34s-39-14-46-34h-8c-9 0-16-7-16-16v-9c0-6 1-12 3-16z"
            fill="#fff"
            stroke="#97a6b8"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M204 93h85c15 0 27 7 35 21l14 23H170l34-44z"
            fill="#e5eefb"
            stroke="#97a6b8"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="193" cy="185" r="35" fill="#697a8e" fillOpacity="0.26" />
          <circle cx="193" cy="185" r="22" fill="#e8ecf3" stroke="#96a3b4" strokeWidth="5" />
          <circle cx="362" cy="185" r="35" fill="#697a8e" fillOpacity="0.26" />
          <circle cx="362" cy="185" r="22" fill="#e8ecf3" stroke="#96a3b4" strokeWidth="5" />
          <circle cx="268" cy="132" r="6" fill="#2f6fe4" />
          <circle cx="285" cy="128" r="7" fill="#2f6fe4" />
          <circle cx="301" cy="134" r="5" fill="#2f6fe4" />
          <path d="M277 150c19 7 34 20 43 37" stroke="#2f6fe4" strokeWidth="16" strokeLinecap="round" />
        </svg>
      </div>
      <div className="valuation-summary">
        <div>
          <div className="eyebrow">שווי שוק מוערך</div>
          <strong className="big-price">{formatNis(vehicle.valuation.marketValue)}</strong>
        </div>
        <p>{vehicle.valuation.note}</p>
      </div>
      <dl className="detail-list">
        <div>
          <dt>רכב</dt>
          <dd>
            {vehicle.make} {vehicle.model}
          </dd>
        </div>
        <div>
          <dt>שנה</dt>
          <dd>{vehicle.year}</dd>
        </div>
        <div>
          <dt>קילומטראז'</dt>
          <dd>{formatMileage(vehicle.mileage)}</dd>
        </div>
        <div>
          <dt>עודכן</dt>
          <dd>{vehicle.valuation.updatedAt}</dd>
        </div>
      </dl>
      <div className="action-stack">
        <button type="button" className="primary-button" onClick={onPrimary}>
          פרסום את הרכב למכירה
        </button>
        <button type="button" className="secondary-button" onClick={onSecondary}>
          צפייה במרקט
        </button>
      </div>
    </section>
  );
}
