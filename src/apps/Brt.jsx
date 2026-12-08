import { useEffect, useState } from 'react'

// Lê public/data/brt.json, gerado por scripts/brt_snapshot.py a partir do GPS
// público do BRT Rio (no GitHub, um workflow atualiza o arquivo sozinho).

export function useBrt() {
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState(false)
  useEffect(() => {
    let vivo = true
    fetch(`./data/brt.json?t=${Date.now()}`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then((d) => vivo && setDados(d))
      .catch(() => vivo && setErro(true))
    return () => { vivo = false }
  }, [])
  return { dados, erro }
}

const hora = (iso) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const dataHora = (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })

// Caixa que enquadra a malha do BRT no mapa.
const LAT = [-23.03, -22.8], LON = [-43.72, -43.16]

export function MiniMapa({ pontos, altura = 120 }) {
  const W = 300, H = altura
  return (
    <svg className="minimapa" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Posição dos BRTs no mapa do Rio">
      {pontos.map(([la, lo, mov], i) => {
        const x = ((lo - LON[0]) / (LON[1] - LON[0])) * W
        const y = ((LAT[1] - la) / (LAT[1] - LAT[0])) * H
        if (x < 0 || x > W || y < 0 || y > H) return null
        return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={mov ? 1.9 : 1.4} fill={mov ? '#F2A541' : 'rgba(230,239,240,.45)'} />
      })}
    </svg>
  )
}

export function BrtWidget({ onAbrir }) {
  const { dados, erro } = useBrt()
  return (
    <button className="widget widget--brt" onClick={onAbrir} aria-label="Abrir app BRT agora">
      <span className="widget__titulo">BRT Rio, agora</span>
      {erro && <span className="nota">Sem dados do BRT no momento.</span>}
      {!dados && !erro && <span className="nota">Carregando…</span>}
      {dados && (
        <>
          <span className="widget__numero">{dados.em_movimento}<small> de {dados.frota} ônibus rodando</small></span>
          <MiniMapa pontos={dados.pontos} altura={96} />
          <span className="nota">Média de {dados.velocidade_media_kmh.toLocaleString('pt-BR')} km/h · atualizado às {hora(dados.atualizado_em)}</span>
        </>
      )}
    </button>
  )
}

export default function Brt() {
  const { dados, erro } = useBrt()
  if (erro) return <p className="vazio">Não encontrei os dados do BRT. Rode <code>npm run brt</code> para gerar o arquivo.</p>
  if (!dados) return <p className="vazio">Carregando os dados do BRT…</p>
  const maxTop = Math.max(...dados.top_linhas.map((l) => l.veiculos))
  return (
    <div className="brt">
      <p>Retrato da frota do BRT carioca a partir do GPS público da prefeitura. Pontos laranja estão em movimento; os claros estão parados (em estação, no trânsito ou na garagem).</p>
      <MiniMapa pontos={dados.pontos} altura={170} />
      <dl className="kpis kpis--3">
        <div><dt>Com GPS ativo</dt><dd>{dados.frota}</dd></div>
        <div><dt>Em movimento</dt><dd>{dados.em_movimento}</dd></div>
        <div><dt>Velocidade média</dt><dd>{dados.velocidade_media_kmh.toLocaleString('pt-BR')} km/h</dd></div>
      </dl>
      <h3>Linhas com mais ônibus</h3>
      <ul className="barras">
        {dados.top_linhas.map((l) => (
          <li key={l.linha}>
            <span>Linha {l.linha}</span>
            <span className="barras__trilho"><span style={{ width: `${(l.veiculos / maxTop) * 100}%`, background: '#F2A541' }} /></span>
            <span>{l.veiculos}</span>
          </li>
        ))}
      </ul>
      <h3>Como funciona</h3>
      <p>A API de GPS não pode ser lida direto do navegador, então um script em Python baixa os dados, descarta posições inválidas ou atrasadas, calcula os indicadores e grava um resumo em JSON. Um workflow do GitHub Actions roda esse script de tempos em tempos e publica o resumo junto com o site.</p>
      <p className="nota">Leitura de {dataHora(dados.atualizado_em)}. Fonte: dados.mobilidade.rio.</p>
    </div>
  )
}
