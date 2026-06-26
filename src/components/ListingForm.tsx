import { useMemo, useState } from 'react';
import type { Listing, Vehicle } from '../types';
import { carImages } from '../data/mockData';
import { formatNis, makeId } from '../utils';

interface ListingFormProps {
  vehicle: Vehicle;
  onPublish: (listing: Listing) => void;
}

export function ListingForm({ vehicle, onPublish }: ListingFormProps) {
  const [form, setForm] = useState({
    price: String(vehicle.valuation.suggestedPrice),
    mileage: String(vehicle.mileage),
    location: 'תל אביב',
    condition: 'טוב מאוד',
    accidents: 'ללא תאונות',
    testValidity: 'עד 10/2026',
    description: `רכב ${vehicle.make} ${vehicle.model} שמור, מטופל בזמן, מעולה למשפחה.`,
    contactName: 'נועה כהן',
    contactPhone: '050-123-4567',
    imageId: carImages[0]
  });

  const recommended = useMemo(() => vehicle.valuation.suggestedPrice, [vehicle.valuation.suggestedPrice]);

  const publish = () => {
    onPublish({
      id: makeId('listing'),
      vehicleId: vehicle.id,
      make: vehicle.make,
      model: vehicle.model,
      year: vehicle.year,
      mileage: Number(form.mileage),
      price: Number(form.price),
      location: form.location,
      condition: form.condition,
      accidents: form.accidents,
      testValidity: form.testValidity,
      description: form.description,
      seller: {
        name: form.contactName,
        phone: form.contactPhone,
        city: form.location
      },
      imageId: form.imageId,
      createdAt: new Date().toISOString().slice(0, 10)
    });
  };

  return (
    <section className="card listing-form">
      <div className="listing-form__prefill">
        <div className="eyebrow">פרטי הרכב שמולאו מראש</div>
        <h2>
          {vehicle.make} {vehicle.model} · {vehicle.year}
        </h2>
        <p className="muted">מחיר יעד מומלץ: {formatNis(recommended)}</p>
      </div>
      <div className="image-picker">
        {carImages.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`image-picker__thumb ${form.imageId === image ? 'is-active' : ''}`}
            onClick={() => setForm((prev) => ({ ...prev, imageId: image }))}
          >
            <img src={image} alt={`תצוגה ${index + 1}`} />
          </button>
        ))}
      </div>
      <div className="form-grid">
        <label>
          <span>מחיר</span>
          <input value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
        </label>
        <label>
          <span>קילומטראז'</span>
          <input value={form.mileage} onChange={(event) => setForm({ ...form, mileage: event.target.value })} />
        </label>
        <label>
          <span>עיר / מיקום</span>
          <input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
        </label>
        <label>
          <span>מצב הרכב</span>
          <input value={form.condition} onChange={(event) => setForm({ ...form, condition: event.target.value })} />
        </label>
        <label>
          <span>היסטוריית תאונות</span>
          <input value={form.accidents} onChange={(event) => setForm({ ...form, accidents: event.target.value })} />
        </label>
        <label>
          <span>טסט</span>
          <input value={form.testValidity} onChange={(event) => setForm({ ...form, testValidity: event.target.value })} />
        </label>
        <label className="full-row">
          <span>תיאור</span>
          <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
        </label>
        <label>
          <span>שם איש קשר</span>
          <input value={form.contactName} onChange={(event) => setForm({ ...form, contactName: event.target.value })} />
        </label>
        <label>
          <span>טלפון</span>
          <input value={form.contactPhone} onChange={(event) => setForm({ ...form, contactPhone: event.target.value })} />
        </label>
      </div>
      <button type="button" className="primary-button" onClick={publish}>
        פרסם מודעה
      </button>
    </section>
  );
}
