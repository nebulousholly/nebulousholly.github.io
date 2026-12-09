# Portfólio de Alexsander Dias

Meu portfólio de analista de dados em formato de sistema operacional no navegador: tela inicial, área de trabalho, janelas que abrem e se arrastam, dock e widgets. No celular, ele vira uma tela de apps.

## O que tem dentro

| App | O que mostra |
|---|---|
| Sobre mim | Trajetória, competências e formação |
| Projetos | LiveBus, Comparador de Textos (TCC), Redija e Dashboard de vendas |
| Experiência | Linha do tempo profissional |
| Currículo | Currículo para ler na tela (sem download) |
| Certificados | Formação e cursos |
| Stack | As ferramentas que uso, com os logos |
| Estudando agora | Pós em Ciência de Dados e técnico em Automação Industrial |
| Terminal SQL | Um SQLite de verdade rodando no navegador (sql.js / WebAssembly). Experimente `SELECT * FROM projetos;` |
| LiveBus | Busca de linha do BRT Rio com traçado, estações (GTFS) e ônibus se movendo pelo GPS público |
| Fotos, Contato e Lixeira | O resto do "sistema" |

Widgets: tema de cores, clima do Rio (Open-Meteo), previsão do BRT 17 na Estação Parque São Paulo e um player do Spotify.

## GPS do BRT

A API de GPS (`dados.mobilidade.rio/gps/brt`) não libera leitura direta pelo navegador (sem CORS).

- **No computador:** o Vite faz a ponte em `/api/gps` (ver `vite.config.js`).
- **Publicado:** a ponte é o worker gratuito da Cloudflare em `ponte/worker.js`. Depois de publicar o worker, crie a variável `VITE_GPS_URL` com o endereço dele em Settings > Secrets and variables > Actions > Variables. Sem ela, o LiveBus e o widget da estação avisam que a previsão está indisponível.
- `scripts/brt_snapshot.py` grava um retrato da frota em `public/data/brt.json`, e `scripts/gtfs_brt.py` gera os traçados e as estações em `public/data/brt_linhas.json`.
- O workflow `.github/workflows/deploy.yml` publica o site no GitHub Pages a cada push e de hora em hora.

## Rodar localmente

```bash
npm install
npm run brt      # atualiza os dados do BRT (Python 3)
npm run dev      # abre em http://localhost:5173 (com a ponte do GPS)
```

Para atualizar textos, projetos ou experiências, edite `src/data.js`. A foto vai em `public/foto.jpg`.

## Tecnologias

React, Vite, sql.js (SQLite em WebAssembly), Leaflet, SVG e Canvas desenhados à mão, Python e GitHub Actions. O papel de parede é gerado por código: curvas de nível calculadas com ruído de Perlin e marching squares.
