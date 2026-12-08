# Portfólio de Alexsander Dias

Meu portfólio de analista de dados em formato de sistema operacional no navegador: tela inicial, área de trabalho, janelas que abrem e se arrastam, dock e widgets. No celular, ele vira uma tela de apps.

## O que tem dentro

| App | O que mostra |
|---|---|
| Sobre mim | Trajetória, competências e formação |
| Projetos | LiveBus, Comparador de Textos (TCC), Redija e Dashboard de vendas, com problema, solução e tecnologias |
| Experiência | Linha do tempo profissional |
| Terminal SQL | Um SQLite de verdade rodando no navegador (sql.js / WebAssembly) com tabelas dos meus projetos, experiência e competências. Experimente `SELECT * FROM projetos;` |
| Dashboard | Painel de e-commerce com KPIs, ACOS, TACOS, margem e curva ABC, filtros por período e canal. Dados 100% fictícios, gerados no navegador |
| BRT agora | Retrato da frota do BRT Rio a partir do GPS público da prefeitura |
| Contato | LinkedIn, GitHub e e-mail |

## Pipeline do BRT

A API de GPS (`dados.mobilidade.rio/gps/brt`) não libera leitura direta pelo navegador. Por isso:

1. `scripts/brt_snapshot.py` baixa as posições, descarta GPS inválido ou atrasado, calcula frota ativa, veículos em movimento, velocidade média e linhas com mais ônibus, e grava `public/data/brt.json`.
2. O workflow `.github/workflows/deploy.yml` roda esse script de hora em hora e republica o site.

## Rodar localmente

```bash
npm install
npm run brt      # atualiza os dados do BRT (Python 3)
npm run dev      # abre em http://localhost:5173
```

Para atualizar textos, projetos ou experiências, edite `src/data.js`. A foto vai em `public/foto.jpg`.

## Tecnologias

React, Vite, sql.js (SQLite em WebAssembly), SVG e Canvas desenhados à mão (sem biblioteca de gráficos), Python e GitHub Actions. O papel de parede é gerado por código: curvas de nível calculadas com ruído de Perlin e marching squares.
