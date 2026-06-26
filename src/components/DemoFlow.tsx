import { navigate } from '../hooks/useHashRoute';

const steps = [
  { label: '1. הרכבים שלי', route: 'vehicles', text: 'פתיחת הרכב הקיים בתוך Pango.' },
  { label: '2. שווי רכב', route: 'valuation', text: 'צפייה בהערכת השווי ובערך השוק.' },
  { label: '3. פרסום', route: 'create', text: 'יצירת מודעה עם נתונים מוכנים מראש.' },
  { label: '4. מרקט', route: 'market', text: 'חיפוש, סינון ומציאת רכב מתאים.' },
  { label: '5. מודעה', route: 'listing/listing-7', text: 'פתיחת מודעת דוגמה עם פירוט.' }
];

export function DemoFlow() {
  return (
    <section className="card demo-flow">
      <div>
        <div className="eyebrow">Demo Flow</div>
        <h2>מסלול מצגת של 2-3 דקות</h2>
        <p className="muted">נווט בין המסכים לפי הסדר כדי להראות את חוויית המכירה המלאה.</p>
      </div>
      <div className="demo-flow__steps">
        {steps.map((step) => (
          <button key={step.route} type="button" className="demo-step" onClick={() => navigate(step.route)}>
            <strong>{step.label}</strong>
            <span>{step.text}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
