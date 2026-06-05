# 🍕 Rosso Mille Miglia — Uputstvo za pokretanje (od početka do kraja)

Sve od kreiranja do funkcionalnog naručivanja pizze. Prati korake redom.

---

## 0. Šta je već urađeno

- ✅ Instalirane biblioteke: `gsap`, `@gsap/react`, `pocketbase`, `nodemailer`, `react-hook-form`, `lucide-react`, `lenis`
- ✅ Napravljen ceo sajt (Hero sa rotirajućom pizzom, meni sa živom izmenom sastojaka, About, Ponude, Kontakt, stranica za naručivanje)
- ✅ API rute `/api/order` i `/api/contact`
- ✅ `.env.local` sa svim promenljivama (treba samo da popuniš lozinke)

Ostaje ti **3 stvari**: pokrenuti PocketBase, napraviti 2 kolekcije, i ubaciti Gmail App Password.

---

## 1. PocketBase (baza za narudžbine)

### 1.1 Preuzmi i pokreni

1. Idi na **https://pocketbase.io/docs/** → preuzmi verziju za **Windows**.
2. Otpakuj `pocketbase.exe` (npr. u `c:\Users\dedaj\pizzeria\pocketbase\`).
3. U PowerShell-u, iz tog foldera:

   ```powershell
   .\pocketbase.exe serve
   ```

   Pokreće se na **http://127.0.0.1:8090**. Ostavi ga da radi u zasebnom prozoru.

4. Otvori admin panel: **http://127.0.0.1:8090/_/** i napravi prvi **superuser** nalog (email + lozinka koju ćeš pamtiti).

### 1.2 Napravi kolekcije

Imaš dve opcije — automatski (brže) ili ručno.

#### Opcija A — automatski skript (preporučeno)

U prozoru projekta (ne u PocketBase prozoru):

```powershell
$env:PB_ADMIN_EMAIL="tvoj-admin@email.com"
$env:PB_ADMIN_PASSWORD="tvoja-admin-lozinka"
node scripts/setup-pocketbase.mjs
```

Skript napravi obe kolekcije sa ispravnim poljima i pravilima. Ako su već napravljene, samo ih preskoči.

#### Opcija B — ručno, kroz admin UI

U admin panelu klikni **New collection** i napravi sledeće:

**Kolekcija `orders`** (tip: Base):

| Polje      | Tip    | Required |
| ---------- | ------ | -------- |
| `name`     | Text   | ✓        |
| `phone`    | Text   | ✓        |
| `email`    | Email  | ✓        |
| `address`  | Text   | ✓        |
| `items`    | JSON   | ✓        |
| `notes`    | Text   |          |
| `subtotal` | Number |          |
| `total`    | Number | ✓        |
| `status`   | Text   |          |

**Kolekcija `contacts`** (tip: Base):

| Polje     | Tip   | Required |
| --------- | ----- | -------- |
| `name`    | Text  | ✓        |
| `email`   | Email | ✓        |
| `subject` | Text  |          |
| `message` | Text  | ✓        |

### 1.3 Dozvoli javno upisivanje (VAŽNO)

Da bi sajt mogao da kreira narudžbine bez admin prijave:

1. Otvori kolekciju `orders` → tab **API Rules**.
2. Kod **Create rule** klikni na katanac da ga **otključaš** i ostavi polje **prazno** (prazno = dozvoljeno svima).
3. Ostala pravila (List/View/Update/Delete) ostavi **zaključana** (čita se samo iz admin panela).
4. Isto ponovi za kolekciju `contacts` (samo Create rule prazno).

> Skript iz Opcije A ovo već podešava automatski.

---

## 2. Gmail SMTP (potvrde na email)

Gmail ne dozvoljava običnu lozinku — treba **App Password**:

1. Uključi **2-Step Verification**: https://myaccount.google.com/security
2. Napravi App Password: https://myaccount.google.com/apppasswords
   - Izaberi „Mail" / „Other", kopiraj **16-cifreni** kod (bez razmaka).

---

## 3. Popuni `.env.local`

Fajl već postoji u korenu projekta. Ubaci pravu lozinku:

```env
NEXT_PUBLIC_POCKETBASE_URL=http://127.0.0.1:8090

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=nikolasovljanski.nevergiveup@gmail.com
SMTP_PASS=ovde16cifaraapp           # ← App Password iz koraka 2
SMTP_FROM="Rosso Mille Miglia <nikolasovljanski.nevergiveup@gmail.com>"
ORDER_NOTIFICATION_EMAIL=nikolasovljanski.nevergiveup@gmail.com
```

> `ORDER_NOTIFICATION_EMAIL` je inbox gde stižu nove narudžbine (može biti i drugi email).
> Posle izmene `.env.local` **restartuj** `npm run dev`.

---

## 4. Pokreni sve

Treba ti **dva** prozora:

**Prozor 1 — PocketBase:**

```powershell
.\pocketbase\pocketbase.exe serve
```

**Prozor 2 — Next.js sajt:**

```powershell
npm run dev
```

Otvori **http://localhost:3000**.

---

## 5. Testiraj naručivanje

1. Klikni **Naruči odmah** (ili biraj pizzu u meniju).
2. Dodaj nekoliko pizza (`+`), popuni ime/telefon/email/adresu.
3. Klikni **Naruči** → treba da vidiš success animaciju (konfete).
4. Proveri:
   - **PocketBase** admin → kolekcija `orders` → nova stavka.
   - **Email** → potvrda kupcu + obaveštenje vlasniku.

---

## 6. Komande za referencu

```powershell
npm run dev      # razvojni server (http://localhost:3000)
npm run build    # produkcioni build
npm run start    # pokreni produkcioni build
npm run lint     # provera koda
```

---

## 7. Rešavanje problema

| Problem                           | Rešenje                                                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `Narudžbina nije sačuvana...`     | PocketBase ne radi ili Create rule nije otključan. Pokreni `pocketbase.exe serve` i proveri korak 1.3.                    |
| Email ne stiže                    | App Password pogrešan, ili nisi restartovao `npm run dev` posle izmene `.env.local`. Proveri i spam folder.               |
| Slika se ne učitava               | Slike su sa Unsplash-a. Ako neka pukne, zameni URL u `src/lib/pizzaData.ts`. Host mora biti dozvoljen u `next.config.ts`. |
| Pizza se ne vrti / nema animacija | Hard refresh (Ctrl+Shift+R). Animacije se isključuju ako je uključen „reduce motion" u OS-u.                              |
| Port 3000 zauzet                  | Već imaš pokrenut server. Ugasi ga ili pusti Next da koristi 3001.                                                        |

---

## 8. Struktura projekta

```
src/
├── app/
│   ├── layout.tsx            # Fontovi, kursor, smooth-scroll, Navbar, Footer
│   ├── page.tsx              # Početna (sve sekcije)
│   ├── menu/page.tsx         # Ceo meni sa filterima
│   ├── order/page.tsx        # Stranica za naručivanje
│   └── api/
│       ├── order/route.ts    # Snima narudžbinu + šalje 2 emaila
│       └── contact/route.ts  # Snima poruku + obaveštava vlasnika
├── components/
│   ├── layout/   (Navbar, Footer, SmoothScroll)
│   ├── sections/ (Hero, MenuSection, AboutSection, OffersSection, ContactSection)
│   └── ui/       (PizzaSpinner, PizzaCard, OrderForm, CursorFollower, MagneticButton)
├── lib/
│   ├── pizzaData.ts          # Sve pizze + boje za animaciju
│   ├── pocketbase.ts         # PB klijent
│   └── mail.ts               # Nodemailer + email šabloni
└── types/index.ts            # TypeScript tipovi
```

Dobar tek! 🍕
