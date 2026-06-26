# Pango Vehicle Marketplace

![Demo Flow](./docs/screenshots/demo-flow.png)
![Vehicle Valuation](./docs/screenshots/valuation.png)
![Marketplace](./docs/screenshots/market.png)

Static hackathon proof of concept for a new Pango tab that lets a user inspect a vehicle valuation, publish a car for sale, and browse a marketplace.

## למה זה מתאים ל-Pango

- מרגיש כמו טאב חדש בתוך האפליקציה
- בנוי ב-RTL ובשפה ויזואלית של Pango
- מסלול קצר וברור: הערכת רכב, פרסום, שיטוט במרקט, פנייה למוכר
- אין backend, אין auth, אין database, ואין API בתשלום

## מה יש באפליקציה

- מסך `הרכבים שלי` עם רכב שמור ונתוני רכב
- מסך `שווי רכב` עם הערכת שווי של `₪58,200`
- מסך יצירת מודעה עם פרטים שמולאו מראש ושמירה ל-`localStorage`
- מסך `מרקט` עם 8 רכבי דמו, חיפוש וסינון
- מסך פרטי מודעה עם השוואה לשווי Pango ו-`Contact` mock
- `Demo Flow` שמציג את המסלול כולו למצגת של 2-3 דקות

## טכנולוגיה

- Vite
- React
- TypeScript
- Vitest

## הרצה מקומית

```bash
npm install
npm run dev
```

## בנייה

```bash
npm run build
```

## בדיקות

```bash
npm run test
```

## דיפלוי ל-GitHub Pages

הפרויקט מוכן לדיפלוי סטטי דרך GitHub Actions.

- workflow נמצא ב-[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
- ה-`base` של Vite מוגדר ב-[`vite.config.ts`](vite.config.ts) ל-`/pango-vehicle-marketplace/`
- אם שם הריפו משתנה, צריך לעדכן גם את ה-`base`

כדי להפעיל דיפלוי:

1. להעלות את הקוד ל-`main`
2. להפעיל GitHub Pages דרך Actions
3. לתת ל-workflow לרוץ

## פיצ'רים שמוכנים להמשך

- נתוני רכב אמיתיים
- שירות הערכת שווי אמיתי
- העלאת תמונות אמיתית
- זהות משתמש
- טיפול אמיתי בפנייה למוכר
- אנליטיקה
- בדיקות משפטיות ורגולטוריות

## דמו מומלץ

1. `הרכבים שלי`
2. `בדיקת שווי רכב`
3. `פרסום את הרכב למכירה`
4. `מרקט`
5. פתיחת מודעה
6. `צור קשר`

## הערות

- נתוני הדמו נמצאים ב-[`src/data/mockData.ts`](src/data/mockData.ts)
- מודעות חדשות נשמרות רק ב-`localStorage` של הדפדפן
- הניווט מבוסס hash כדי לעבוד טוב עם GitHub Pages
