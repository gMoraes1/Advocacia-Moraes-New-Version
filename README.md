# Advocacia Moraes

Site institucional em React + TypeScript (Vite), com visual sóbrio de escritório
de advocacia: títulos em serifa (Fraunces), superfícies planas sobre papel quente
e verde-petróleo nas ações.

## Rodando

Precisa de Node 20 (o Vite 7 não roda no Node 16).

```bash
nvm use        # lê o .nvmrc
npm install
npm run dev
```

`npm run build` faz o typecheck e gera a pasta `dist/`.

## Onde mexer

- `src/content/site.ts`: todo o texto do site (contato, áreas, perguntas, sobre,
  nome e OAB do advogado). Contato, nome e OAB estão com valores de exemplo;
  troque antes de publicar.
- `public/retrato.jpg`: foto do advogado mostrada no topo (proporção 4:5).
  Enquanto o arquivo não existir, o site mostra um espaço reservado.
- `src/index.css`: tokens da identidade (cores, fontes, raios, sombras).
- `src/sections/`: uma pasta por seção da página, cada uma com seu `.css`.
