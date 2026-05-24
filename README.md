# splitnest-fe

App mobile **SplitNest** — interfaccia utente per la gestione delle spese condivise tra coinquilini.

## Stack

- React Native 0.85 + Expo SDK 56
- TypeScript
- Expo Router (file-based routing)
- NativeWind (Tailwind CSS per React Native)
- Zustand (state management locale)
- React Hook Form + Zod (form e validazione)
- date-fns (gestione date)

## Avvio rapido

```bash
npm install
npx expo start
```

Selezionare poi la piattaforma target:

- `a` — Android (emulatore o dispositivo fisico)
- `i` — iOS (simulatore, solo macOS)
- `w` — Web (browser)

## Struttura

```
app/                    # Schermate e routing (Expo Router)
  (auth)/               # Flusso onboarding e autenticazione
  (tabs)/               # Tab principali dell'app (home, spese, saldi, ecc.)
  expense/              # Dettaglio e aggiunta spesa
  premium/              # Schermata paywall
  recurring/            # Pagamenti ricorrenti
src/
  components/           # Componenti UI riutilizzabili
  constants/            # Costanti (categorie, colori, ecc.)
  store/                # Store Zustand (auth, spese, household)
  types/                # Tipi TypeScript condivisi
  utils/                # Funzioni di utilità (saldi, valute)
assets/                 # Immagini, icone, font
design/                 # Export Figma e riferimenti di design
```

## Schermate principali

| Schermata | Descrizione |
|---|---|
| Onboarding / Login | Accesso e registrazione con JWT |
| Home (Dashboard) | Panoramica saldi e spese recenti della casa |
| Expenses | Lista completa delle spese |
| Balances | Saldi tra i membri e suggerimenti rimborso |
| Add Expense | Aggiunta rapida di una nuova spesa |
| Settings | Gestione profilo e casa |
