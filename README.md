# Gestionale base

Base Next.js con tre pagine:
- Dashboard (`/dashboard`)
- Atleti (`/atleti`)
- Attività (`/attivita`)

Non sono presenti login, autenticazione, ruoli, database o protezioni.

## Avvio in Visual Studio Code

1. Estrai la cartella dal file ZIP.
2. Apri la cartella `gestionale-base` in VS Code.
3. Apri il terminale integrato.
4. Esegui:

```bash
npm install
npm run dev
```

5. Apri http://localhost:3000

La pagina iniziale reindirizza automaticamente a `/dashboard`.

## Logo

Il logo è attualmente rappresentato da un segnaposto. Quando avrai il percorso e il nome del file, si aggiorna `components/WorkInProgress.tsx` per visualizzarlo su tutte e tre le pagine.

## Personalizzazione

Colori e layout sono definiti in `app/globals.css`.
La navigazione è in `components/Sidebar.tsx`.
