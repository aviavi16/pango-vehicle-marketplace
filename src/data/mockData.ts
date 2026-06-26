import type { Listing, Vehicle } from '../types';
import { formatNis } from '../utils';

const svg = (accent: string, body: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${body}" stop-opacity="0.08"/>
        </linearGradient>
      </defs>
      <rect width="960" height="640" rx="48" fill="url(#g)"/>
      <circle cx="248" cy="360" r="118" fill="${accent}" fill-opacity="0.08"/>
      <circle cx="710" cy="348" r="138" fill="${body}" fill-opacity="0.08"/>
      <path d="M185 392c13-54 53-93 113-101l82-81h176c55 0 97 28 122 75l27 53h63c28 0 51 23 51 51v55c0 18-15 33-33 33h-31c-10 42-47 73-92 73s-82-31-92-73H376c-10 42-47 73-92 73s-82-31-92-73h-16c-18 0-33-15-33-33v-12c0-11 1-21 4-30z" fill="#fff" stroke="#7f90aa" stroke-width="10" stroke-linejoin="round"/>
      <path d="M364 205h163c28 0 49 13 65 40l25 41H319l45-81z" fill="#eaf2ff" stroke="#7f90aa" stroke-width="8" stroke-linejoin="round"/>
      <ellipse cx="318" cy="499" rx="61" ry="61" fill="#7f90aa" fill-opacity="0.28"/>
      <ellipse cx="650" cy="499" rx="61" ry="61" fill="#7f90aa" fill-opacity="0.28"/>
      <ellipse cx="318" cy="499" rx="37" ry="37" fill="#dfe6f3" stroke="#9babbd" stroke-width="8"/>
      <ellipse cx="650" cy="499" rx="37" ry="37" fill="#dfe6f3" stroke="#9babbd" stroke-width="8"/>
      <circle cx="492" cy="420" r="18" fill="${accent}"/>
      <text x="52%" y="88%" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" fill="#3f5575">${label}</text>
    </svg>
  `)}`;

export const carImages = [
  svg('#2f6fe4', '#244d93', 'Pango Market'),
  svg('#0f7ea2', '#09476f', 'City Drive'),
  svg('#b43ba6', '#6f226b', 'Urban Ride'),
  svg('#ff7b5c', '#a94530', 'Family Car')
];

export const featuredVehicle: Vehicle = {
  id: 'veh-1',
  make: 'Audi',
  model: 'A4',
  year: 2020,
  plate: '75-663-76',
  engine: '1.4',
  ownership: 2,
  mileage: 56000,
  valuation: {
    marketValue: 58200,
    suggestedPrice: 59800,
    note: 'הערכת מחיר לפי נתוני שוק עדכניים ופרטי הרכב שלך.',
    updatedAt: '2026-10-25'
  }
};

export const demoVehicles: Vehicle[] = [
  featuredVehicle,
  {
    id: 'veh-2',
    make: 'Toyota',
    model: 'Corolla',
    year: 2019,
    plate: '32-118-40',
    engine: '1.6',
    ownership: 1,
    mileage: 78000,
    valuation: {
      marketValue: 73900,
      suggestedPrice: 75500,
      note: 'רכב שמור עם ביקוש יציב במרכז הארץ.',
      updatedAt: '2026-10-21'
    }
  }
];

const sellerNames = ['נועה כהן', 'דניאל לוי', 'מיכל סבן', 'איתן פרידמן', 'רועי בן דוד'];

const baseListings: Listing[] = [
  {
    id: 'listing-1',
    vehicleId: 'remote-1',
    make: 'Toyota',
    model: 'Corolla',
    year: 2021,
    mileage: 46000,
    price: 89500,
    location: 'תל אביב',
    condition: 'מצוין',
    accidents: 'ללא תאונות',
    testValidity: 'עד 11/2026',
    description: 'רכב משפחתי חסכוני, שמור מאוד, יד פרטית, טיפולים בזמן.',
    seller: { name: sellerNames[0], phone: '050-123-4567', city: 'תל אביב' },
    imageId: carImages[0],
    createdAt: '2026-06-14'
  },
  {
    id: 'listing-2',
    vehicleId: 'remote-2',
    make: 'Hyundai',
    model: 'i10',
    year: 2020,
    mileage: 38000,
    price: 58500,
    location: 'פתח תקווה',
    condition: 'טוב',
    accidents: 'תאונה קלה בשטח חניה',
    testValidity: 'עד 03/2027',
    description: 'עירונית זריזה עם מצלמת רוורס, מתאימה למי שמחפש הוצאה נמוכה.',
    seller: { name: sellerNames[1], phone: '050-222-8899', city: 'פתח תקווה' },
    imageId: carImages[1],
    createdAt: '2026-05-30'
  },
  {
    id: 'listing-3',
    vehicleId: 'remote-3',
    make: 'Kia',
    model: 'Picanto',
    year: 2022,
    mileage: 21000,
    price: 71500,
    location: 'חולון',
    condition: 'מעולה',
    accidents: 'ללא תאונות',
    testValidity: 'עד 08/2026',
    description: 'קטנה, חסכונית ונוחה לחניה. אידיאלית לנהגים צעירים.',
    seller: { name: sellerNames[2], phone: '050-444-1010', city: 'חולון' },
    imageId: carImages[2],
    createdAt: '2026-05-26'
  },
  {
    id: 'listing-4',
    vehicleId: 'remote-4',
    make: 'Suzuki',
    model: 'Swift',
    year: 2018,
    mileage: 91000,
    price: 46900,
    location: 'רעננה',
    condition: 'טוב מאוד',
    accidents: 'ללא תאונות',
    testValidity: 'עד 09/2026',
    description: 'רכב אמין עם תחזוקה מסודרת והיסטוריית טיפולים מלאה.',
    seller: { name: sellerNames[3], phone: '050-666-7788', city: 'רעננה' },
    imageId: carImages[3],
    createdAt: '2026-06-02'
  },
  {
    id: 'listing-5',
    vehicleId: 'remote-5',
    make: 'Mitsubishi',
    model: 'Attrage',
    year: 2017,
    mileage: 124000,
    price: 39900,
    location: 'ירושלים',
    condition: 'סביר',
    accidents: 'תיקון קוסמטי מאחור',
    testValidity: 'עד 12/2026',
    description: 'מחיר אטרקטיבי, מתאים למי שמחפש משפחתית פשוטה וזולה.',
    seller: { name: sellerNames[4], phone: '050-900-3344', city: 'ירושלים' },
    imageId: carImages[0],
    createdAt: '2026-06-09'
  },
  {
    id: 'listing-6',
    vehicleId: 'remote-6',
    make: 'Renault',
    model: 'Clio',
    year: 2019,
    mileage: 68000,
    price: 55900,
    location: 'מודיעין',
    condition: 'טוב',
    accidents: 'ללא תאונות',
    testValidity: 'עד 02/2027',
    description: 'מכונית נוחה ליום יום, בעלים קודמים שמרו עליה בקפידה.',
    seller: { name: sellerNames[0], phone: '050-123-4567', city: 'מודיעין' },
    imageId: carImages[1],
    createdAt: '2026-06-18'
  },
  {
    id: 'listing-7',
    vehicleId: 'remote-7',
    make: 'Audi',
    model: 'A4',
    year: 2020,
    mileage: 56000,
    price: 58200,
    location: 'הרצליה',
    condition: 'מצוין',
    accidents: 'ללא תאונות',
    testValidity: 'עד 10/2026',
    description: 'גרסה שמורה מאוד, נראית מעולה ומתאימה לאנשי עסקים.',
    seller: { name: sellerNames[1], phone: '050-222-8899', city: 'הרצליה' },
    imageId: carImages[2],
    createdAt: '2026-06-22'
  },
  {
    id: 'listing-8',
    vehicleId: 'remote-8',
    make: 'Mazda',
    model: '3',
    year: 2021,
    mileage: 35000,
    price: 102000,
    location: 'כפר סבא',
    condition: 'מעולה',
    accidents: 'ללא תאונות',
    testValidity: 'עד 07/2027',
    description: 'רמת גימור גבוהה, חוויית נהיגה חזקה, שמורה ומטופלת.',
    seller: { name: sellerNames[2], phone: '050-444-1010', city: 'כפר סבא' },
    imageId: carImages[3],
    createdAt: '2026-06-24'
  }
];

export function seedListings(): Listing[] {
  return baseListings.map((listing) => ({
    ...listing,
    price: listing.price
  }));
}

export const makes = ['הכול', 'Audi', 'Toyota', 'Hyundai', 'Kia', 'Suzuki', 'Mitsubishi', 'Renault', 'Mazda'];
export const priceRanges = ['הכול', 'עד 50,000', '50,000-80,000', '80,000-110,000', '110,000+'];
export const years = ['הכול', '2017', '2018', '2019', '2020', '2021', '2022'];
export const locations = ['הכול', 'תל אביב', 'פתח תקווה', 'חולון', 'רעננה', 'ירושלים', 'מודיעין', 'הרצליה', 'כפר סבא'];

export function recommendedHint(price: number) {
  return `${formatNis(price)} הוא מחיר היעד המומלץ למסלול מכירה מהיר.`;
}
