import { useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { BottomNav } from './components/BottomNav';
import { ContactModal } from './components/ContactModal';
import { DemoFlow } from './components/DemoFlow';
import { FilterBar } from './components/FilterBar';
import { ListingCard } from './components/ListingCard';
import { ListingForm } from './components/ListingForm';
import { ValuationCard } from './components/ValuationCard';
import { VehicleCard } from './components/VehicleCard';
import { demoVehicles, featuredVehicle, locations, makes, priceRanges, seedListings, years } from './data/mockData';
import { useHashRoute, navigate } from './hooks/useHashRoute';
import type { Listing, ListingFilters } from './types';
import { formatMileage, formatNis, getCloseValuationBadge, loadListings, saveListings } from './utils';

const initialFilters: ListingFilters = {
  search: '',
  make: 'הכול',
  price: 'הכול',
  year: 'הכול',
  location: 'הכול'
};

function matchesFilters(listing: Listing, filters: ListingFilters) {
  const search = filters.search.trim().toLowerCase();
  const matchesSearch =
    !search ||
    `${listing.make} ${listing.model} ${listing.location} ${listing.seller.name}`.toLowerCase().includes(search);
  const matchesMake = filters.make === 'הכול' || listing.make === filters.make;
  const matchesYear = filters.year === 'הכול' || String(listing.year) === filters.year;
  const matchesLocation = filters.location === 'הכול' || listing.location === filters.location;
  let matchesPrice = true;
  if (filters.price === 'עד 50,000') matchesPrice = listing.price <= 50000;
  if (filters.price === '50,000-80,000') matchesPrice = listing.price > 50000 && listing.price <= 80000;
  if (filters.price === '80,000-110,000') matchesPrice = listing.price > 80000 && listing.price <= 110000;
  if (filters.price === '110,000+') matchesPrice = listing.price > 110000;
  return matchesSearch && matchesMake && matchesYear && matchesLocation && matchesPrice;
}

export function App() {
  const route = useHashRoute();
  const [listings, setListings] = useState<Listing[]>(() => {
    const stored = loadListings();
    return stored.length ? [...seedListings(), ...stored] : seedListings();
  });
  const [filters, setFilters] = useState(initialFilters);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeListingId, setActiveListingId] = useState<string | null>(null);

  useEffect(() => {
    const custom = listings.filter((listing) => listing.id.startsWith('listing-') && !seedListings().some((seed) => seed.id === listing.id));
    saveListings(custom);
  }, [listings]);

  const activeListing =
    route.screen === 'listing' ? listings.find((listing) => listing.id === route.id) ?? listings[0] : null;

  const filteredListings = useMemo(() => listings.filter((listing) => matchesFilters(listing, filters)), [filters, listings]);

  const content = (() => {
    switch (route.screen) {
      case 'vehicles':
        return (
          <div className="screen-stack">
            <section className="intro-banner">
              <div className="eyebrow">רכב מחובר ל-Pango</div>
              <h1>הכי פשוט לראות, להעריך ולמכור את הרכב שלך</h1>
              <p>מסך דמו שמרגיש כמו טאב חדש בתוך האפליקציה.</p>
            </section>
            <VehicleCard vehicle={demoVehicles[0]} onSelect={() => navigate('valuation')} />
            <section className="quick-actions">
              <button type="button" className="primary-button" onClick={() => navigate('valuation')}>
                בדיקת שווי רכב
              </button>
              <button type="button" className="secondary-button" onClick={() => navigate('create')}>
                פרסום הרכב למכירה
              </button>
            </section>
          </div>
        );
      case 'valuation':
        return (
          <ValuationCard
            vehicle={featuredVehicle}
            onPrimary={() => navigate('create')}
            onSecondary={() => navigate('market')}
          />
        );
      case 'create':
        return (
          <ListingForm
            vehicle={featuredVehicle}
            onPublish={(listing) => {
              setListings((current) => [listing, ...current]);
              navigate(`listing/${listing.id}`);
            }}
          />
        );
      case 'market':
        return (
          <div className="screen-stack">
            <section className="market-hero card">
              <div>
                <div className="eyebrow">המרקט של Pango</div>
                <h1>חיפוש מהיר בין רכבים שמוצעים למכירה</h1>
                <p className="muted">הכול ברוח Pango: נקי, יעיל, וקל לניווט מהטלפון.</p>
              </div>
              <button type="button" className="primary-button" onClick={() => navigate('demo')}>
                Demo Flow
              </button>
            </section>
            <FilterBar
              filters={filters}
              makes={makes}
              priceRanges={priceRanges}
              years={years}
              locations={locations}
              onChange={setFilters}
            />
            <section className="results-grid">
              {filteredListings.length ? (
                filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    valuationHint={listing.make === 'Audi' && listing.model === 'A4' ? featuredVehicle.valuation.marketValue : 0}
                    onOpen={() => navigate(`listing/${listing.id}`)}
                  />
                ))
              ) : (
                <div className="empty-state card">
                  <h2>לא נמצאו תוצאות</h2>
                  <p className="muted">נסה לשנות את הסינון או לאפס את החיפוש.</p>
                  <button type="button" className="secondary-button" onClick={() => setFilters(initialFilters)}>
                    אפס סינון
                  </button>
                </div>
              )}
            </section>
          </div>
        );
      case 'listing':
        return activeListing ? (
          <div className="screen-stack">
            <section className="listing-detail card">
              <div className="listing-detail__image">
                <img src={activeListing.imageId} alt={`${activeListing.make} ${activeListing.model}`} />
              </div>
              <div className="listing-detail__title">
                <div>
                  <div className="eyebrow">פרטי מודעה</div>
                  <h1>
                    {activeListing.make} {activeListing.model}
                  </h1>
                </div>
                <strong className="big-price">{formatNis(activeListing.price)}</strong>
              </div>
              <div className="detail-grid">
                <div>
                  <span>שנה</span>
                  <strong>{activeListing.year}</strong>
                </div>
                <div>
                  <span>קילומטראז'</span>
                  <strong>{formatMileage(activeListing.mileage)}</strong>
                </div>
                <div>
                  <span>עיר</span>
                  <strong>{activeListing.location}</strong>
                </div>
                <div>
                  <span>מצב</span>
                  <strong>{activeListing.condition}</strong>
                </div>
              </div>
              <div className="valuation-compare">
                <div className="eyebrow">השוואה לשווי Pango</div>
                <p>
                  {getCloseValuationBadge(activeListing.price, featuredVehicle.valuation.marketValue)
                    ? 'מחיר מבוקש מול הערכת שווי קרובים יחסית.'
                    : 'מחיר מבוקש מול הערכת שווי הרכב.'}
                </p>
                <strong>
                  {activeListing.price >= featuredVehicle.valuation.marketValue ? 'מעל השווי' : 'מתחת לשווי'}
                </strong>
              </div>
              <section className="seller-card">
                <div className="eyebrow">פרטי מוכר</div>
                <h3>{activeListing.seller.name}</h3>
                <p className="muted">{activeListing.seller.city}</p>
                <p dir="ltr">{activeListing.seller.phone}</p>
              </section>
              <p className="description">{activeListing.description}</p>
              <div className="action-stack">
                <button type="button" className="primary-button" onClick={() => setContactOpen(true)}>
                  צור קשר
                </button>
                <button type="button" className="secondary-button" onClick={() => setActiveListingId(activeListing.id)}>
                  שמור מודעה
                </button>
                <button type="button" className="ghost-button" onClick={() => navigate('market')}>
                  חזור למרקט
                </button>
              </div>
            </section>
            <ContactModal
              open={contactOpen}
              onClose={() => setContactOpen(false)}
              sellerName={activeListing.seller.name}
              sellerPhone={activeListing.seller.phone}
            />
          </div>
        ) : (
          <div className="empty-state card">
            <h2>המודעה לא נמצאה</h2>
            <button type="button" className="primary-button" onClick={() => navigate('market')}>
              חזרה למרקט
            </button>
          </div>
        );
      case 'demo':
        return <DemoFlow />;
      default:
        return null;
    }
  })();

  const titleMap: Record<string, string> = {
    vehicles: 'הרכבים שלי',
    valuation: 'שווי הרכב',
    create: 'פרסום רכב',
    market: 'מרקט',
    listing: 'פרטי מודעה',
    demo: 'Demo Flow'
  };

  return (
    <AppShell
      title={titleMap[route.screen]}
      subtitle="Pango Vehicle Marketplace"
      actions={
        <button type="button" className="ghost-button" onClick={() => navigate('demo')}>
          Demo Flow
        </button>
      }
      footer={<BottomNav active={route.screen === 'listing' ? 'market' : route.screen} />}
    >
      {content}
    </AppShell>
  );
}
