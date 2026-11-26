# Advocacia Moraes

Site institucional em React + TypeScript (Vite), com uma linguagem visual inspirada no
dash da TOOQ (superfícies em relevo, eyebrows em mono), mas com paleta própria:
verde-petróleo nas ações, tons de pedra quente e tema escuro verde-noite.

## Rodando

Precisa de Node 20 (o Vite 7 não roda no Node 16).

```bash
nvm use        # lê o .nvmrc
npm install
npm run dev
```

`npm run build` faz o typecheck e gera a pasta `dist/`.

## Onde mexer

- `src/content/site.ts`: todo o texto do site (contato, áreas, perguntas, sobre).
  Os dados de contato estão com valores de exemplo; troque antes de publicar.
- `src/index.css`: tokens da identidade (cores, fontes, raios, sombras).
- `src/styles/dark.css`: tema escuro.
- `src/sections/`: uma pasta por seção da página, cada uma com seu `.css`.
