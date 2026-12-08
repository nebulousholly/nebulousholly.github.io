// Ponte do GPS do BRT para o portfólio publicado (Cloudflare Workers, plano gratuito).
// A API da prefeitura não libera acesso direto do navegador; este worker busca os
// dados e devolve com o cabeçalho CORS. Guarda em cache por 10 s para não sobrecarregar a fonte.
//
// Depois de publicar o worker, defina VITE_GPS_URL com o endereço dele no build
// (no GitHub: Settings > Secrets and variables > Actions > Variables).

const FONTE = 'https://dados.mobilidade.rio/gps/brt'
const ORIGENS = ['https://nebulousholly.github.io', 'http://localhost:4173', 'http://localhost:5173']

export default {
  async fetch(request, env, ctx) {
    const origem = request.headers.get('Origin') || ''
    const permitida = ORIGENS.includes(origem) ? origem : ORIGENS[0]
    const cabecalhos = { 'Access-Control-Allow-Origin': permitida, 'Vary': 'Origin', 'Cache-Control': 'public, max-age=10' }
    if (request.method === 'OPTIONS') return new Response(null, { headers: cabecalhos })

    const cache = caches.default
    const chave = new Request(FONTE)
    let resposta = await cache.match(chave)
    if (!resposta) {
      const r = await fetch(FONTE, { headers: { 'User-Agent': 'portfolio-livebus/1.0' } })
      if (!r.ok) return new Response('Fonte indisponível', { status: 502, headers: cabecalhos })
      resposta = new Response(await r.text(), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=10' } })
      ctx.waitUntil(cache.put(chave, resposta.clone()))
    }
    return new Response(resposta.body, { headers: { ...cabecalhos, 'Content-Type': 'application/json' } })
  },
}
