# Sorrento Wonders Apartment

Landing page Next.js 15 per casa vacanza Sorrento Wonders Apartment, con tutti i tour ed esperienze che rimandano via WhatsApp a +39 366 143 9163.

## Sviluppo locale

```bash
npm install
npm run dev
```

Apri http://localhost:3000

## Deploy su Vercel

Tre modi:

### 1. Via GitHub (consigliato)
1. Crea un repo nuovo su GitHub (es. `sorrento-wonders`)
2. Carica questi file
3. Vai su https://vercel.com → "Add New Project" → importa il repo
4. Lascia tutto di default → Deploy

### 2. Via Vercel CLI
```bash
npm install -g vercel
vercel
```
Segui le istruzioni a schermo.

### 3. Trascina la cartella
1. Vai su https://vercel.com
2. Trascina la cartella del progetto sulla pagina di import

## Personalizzazioni rapide

- **Numero WhatsApp**: cambia `WHATSAPP_NUMBER` in `app/page.tsx` (linea 3)
- **Aggiungere/togliere tour**: edita gli array `privateBoatTours`, `sharedBoatTours`, `transfersAndOther`
- **Colori**: in `tailwind.config.ts` sotto `colors`
- **Font**: in `app/layout.tsx` (attualmente Cormorant Garamond display + Manrope body)

## Note

- Tutti i link aprono WhatsApp con messaggio pre-compilato "Vorrei richiedere informazioni per il tour..."
- Sito statico/SSR pronto per Vercel (free tier, sempre online)
- Niente dipendenze esotiche, build veloce
