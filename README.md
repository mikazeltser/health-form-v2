# 📋 הצהרת בריאות — Next.js + Prisma + Resend

טופס הצהרת בריאות מקוון בעברית עם RTL מלא, 4 שלבים, שמירה ל-PostgreSQL, ושליחת מייל HTML יפה דרך Resend.

---

## 🗂 מבנה הפרויקט

```
src/
├── app/
│   ├── layout.tsx                     # Layout + RTL
│   ├── page.tsx                       # דף ראשי — הטופס
│   ├── globals.css
│   ├── admin/
│   │   └── page.tsx                   # 📊 לוח בקרה Admin
│   ├── components/
│   │   └── HealthForm.tsx             # הטופס המלא (4 שלבים)
│   └── api/
│       ├── send-health-form/
│       │   └── route.ts               # שמירה ל-DB + שליחת מייל
│       └── admin/
│           ├── route.ts               # GET — רשימת כל הטפסים
│           └── [id]/route.ts          # GET — טופס ספציפי
├── lib/
│   ├── prisma.ts                      # Prisma singleton client
│   └── emailTemplate.ts              # בניית HTML למייל
prisma/
└── schema.prisma                      # מודל DB
```

---

## 🚀 הפעלה מקומית

### שלב 1 — התקן תלויות
```bash
npm install
```

### שלב 2 — צור קובץ סביבה
```bash
cp .env.local.example .env.local
```

ומלא את ה-`.env.local`:
```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
TO_EMAIL=ohad@levsaar.co.il
DATABASE_URL=postgres://user:pass@host:5432/dbname?sslmode=require
```

### שלב 3 — הרץ Migration
```bash
npx prisma migrate dev --name init
# או אם אתה רק רוצה לדחוף את הסכמה:
npx prisma db push
```

### שלב 4 — הפעל
```bash
npm run dev
```

- טופס: http://localhost:3000
- Admin: http://localhost:3000/admin

---

## 🗄 איפה לקבל PostgreSQL בחינם?

### אפשרות א׳ — Neon (מומלץ, חינמי)
1. היכנסי ל-[neon.tech](https://neon.tech) ← הרשמה חינמית
2. צרי Project חדש
3. לחצי **Connection string** → העתיקי את ה-URL
4. הדביקי ב-`DATABASE_URL`

### אפשרות ב׳ — Vercel Postgres
1. ב-Vercel לכי ל-**Storage → Create Database → Postgres**
2. חברי לפרויקט שלך
3. המשתנה `DATABASE_URL` ייווסף אוטומטית

### אפשרות ג׳ — Supabase
1. היכנסי ל-[supabase.com](https://supabase.com) ← הרשמה חינמית
2. צרי פרויקט חדש
3. לכי ל-**Settings → Database → Connection string**
4. העתיקי את ה-URI

---

## ☁️ העלאה ל-Vercel

### שלב 1 — דחפי לGitHub
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/health-declaration.git
git push -u origin main
```

### שלב 2 — חברי ל-Vercel
1. היכנסי ל-[vercel.com](https://vercel.com)
2. לחצי **New Project** → בחרי את ה-repository
3. לחצי **Deploy**

### שלב 3 — הוסיפי משתני סביבה
ב-Vercel לכי ל: **Settings → Environment Variables**

| שם | ערך |
|----|-----|
| `RESEND_API_KEY` | המפתח מ-Resend |
| `TO_EMAIL` | `ohad@levsaar.co.il` |
| `DATABASE_URL` | ה-URL של הDB שלך |

### שלב 4 — Redeploy + Migration
```bash
# לאחר הגדרת ה-env vars, הרץ:
npx prisma migrate deploy
# או
npx prisma db push
```

---

## 📧 איך מקבלים Resend API Key?

1. הירשמי בחינם ב-[resend.com](https://resend.com)
2. לחצי **API Keys → Create API Key**
3. העתיקי את המפתח (מתחיל ב-`re_`)
4. הדביקי ב-`RESEND_API_KEY`

> 📌 בחשבון חינמי ניתן לשלוח **רק** למייל שאתה מאמת.
> לשליחה לכל מייל — הוסיפי דומיין מאומת ב-Resend.

---

## 🔐 אבטחת ה-Admin

כרגע ה-Admin פתוח. לאבטחה בסיסית ניתן להוסיף middleware:

```typescript
// middleware.ts (בתיקייה הראשית)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const auth = request.headers.get("authorization");
    const password = process.env.ADMIN_PASSWORD || "secret";
    if (auth !== `Bearer ${password}`) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
  }
  return NextResponse.next();
}
```

---

## 📊 URL-ים

| עמוד | כתובת |
|------|--------|
| טופס למשתמש | `/` |
| לוח בקרה Admin | `/admin` |
| API שליחה | `POST /api/send-health-form` |
| API רשימה | `GET /api/admin` |
| API פרטים | `GET /api/admin/:id` |
