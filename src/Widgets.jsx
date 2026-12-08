import { useEffect, useState } from 'react'
import { TEMAS } from './temas'
import { perfil, projetos, experiencias, competencias } from './data'

export function TemaWidget({ tema, setTema }) {
  return (
    <div className="widget">
      <p className="widget__rotulo">Escolha um tema</p>
      <div className="temas" role="radiogroup" aria-label="Tema de cores">
        {TEMAS.map((t) => (
          <button
            key={t.id}
            role="radio"
            aria-checked={tema.id === t.id}
            aria-label={t.nome}
            title={t.nome}
            className="temas__bola"
            style={{ '--c': t.acento }}
            onClick={() => setTema(t.id)}
          />
        ))}
      </div>
    </div>
  )
}

// Códigos de tempo da OMM usados pela Open-Meteo.
const CEU = [
  [[0], 'Céu limpo'], [[1, 2], 'Poucas nuvens'], [[3], 'Nublado'], [[45, 48], 'Neblina'],
  [[51, 53, 55, 56, 57], 'Garoa'], [[61, 63, 65, 66, 67, 80, 81, 82], 'Chuva'], [[95, 96, 99], 'Tempestade'],
]
const descreverCeu = (c) => CEU.find(([cs]) => cs.includes(c))?.[1] ?? 'Tempo variável'

export function ClimaWidget() {
  const [clima, setClima] = useState(null)
  useEffect(() => {
    let vivo = true
    fetch('https://api.open-meteo.com/v1/forecast?latitude=-22.91&longitude=-43.17&current=temperature_2m,weather_code,wind_speed_10m&timezone=America%2FSao_Paulo')
      .then((r) => r.json())
      .then((d) => vivo && setClima(d.current))
      .catch(() => vivo && setClima(false))
    return () => { vivo = false }
  }, [])
  return (
    <div className="widget">
      <div className="widget__topo">
        <p className="widget__rotulo">{perfil.cidade}</p>
        <span className="status"><i aria-hidden="true" /> Aberto a vagas</span>
      </div>
      {clima === null && <p className="widget__grande widget__grande--vazio">--°</p>}
      {clima === false && <p className="widget__sub">Clima indisponível agora.</p>}
      {clima && (
        <>
          <p className="widget__grande">{Math.round(clima.temperature_2m)}°</p>
          <p className="widget__sub">{descreverCeu(clima.weather_code)}, vento de {Math.round(clima.wind_speed_10m)} km/h</p>
        </>
      )}
    </div>
  )
}

export function NumerosWidget() {
  const itens = [
    [projetos.length, 'Projetos'],
    [new Set(experiencias.map((e) => e.empresa)).size, 'Empresas'],
    [competencias.reduce((n, c) => n + c.itens.length, 0), 'Competências'],
  ]
  return (
    <div className="widget">
      <p className="widget__rotulo">Em números</p>
      <dl className="numeros">
        {itens.map(([n, r]) => <div key={r}><dt>{r}</dt><dd>{n}</dd></div>)}
      </dl>
    </div>
  )
}

// ---------- Estação de casa: quanto falta para o próximo BRT ----------
import { useGps, useLinhas, previsoes, pedirLinha } from './gps'
import { minhaEstacao, musica } from './data'

export function EstacaoWidget({ onAbrir }) {
  const linhas = useLinhas()
  const { veiculos, aoVivo } = useGps()
  const linha = linhas?.find((l) => l.linha === minhaEstacao.linha)
  const abrir = () => { pedirLinha(minhaEstacao.linha); onAbrir() }
  const sentidos = linha ? [...linha.sentidos].sort((a, b) => a.destino.localeCompare(b.destino)).reverse() : []
  const texto = (m) => (m <= 0 ? 'instantes' : `${m} min`)
  return (
    <div className="widget">
      <div className="widget__topo">
        <p className="widget__rotulo">{minhaEstacao.estacao}</p>
        {linha && <span className="lb__num" style={{ '--cor': linha.cor }}>{linha.linha}</span>}
      </div>
      {!linha && <p className="widget__sub">Carregando a linha…</p>}
      {linha && aoVivo === false && <p className="widget__sub">A previsão de chegada funciona com o GPS ao vivo, que está fora do ar agora.</p>}
      {linha && aoVivo !== false && (
        <ul className="estw">
          {sentidos.map((s) => {
            const p = aoVivo ? previsoes(s, minhaEstacao.estacao, veiculos, linha.linha) : []
            const destino = s.destino.replace(/^(Terminal|Estação) /, '')
            return (
              <li key={s.direcao}>
                <span className="estw__destino">Sentido {destino}</span>
                <span className="estw__depois">{p[1] ? `próximo em ${texto(p[1].minutos)}` : 'sem outro ônibus'}</span>
                <span className={`estw__tempo${p[0] && p[0].minutos <= 0 ? ' is-chegando' : ''}`}>
                  {aoVivo === null ? '…' : p[0] ? (p[0].minutos <= 0 ? 'Chegando' : <>{p[0].minutos}<small> min</small></>) : '--'}
                </span>
              </li>
            )
          })}
        </ul>
      )}
      <div className="widget__rodape">
        <span className="widget__sub">{aoVivo ? 'Estimativa ao vivo' : ''}</span>
        <button className="widget__link" onClick={abrir}>Ver no mapa <span aria-hidden="true">→</span></button>
      </div>
    </div>
  )
}

// ---------- Música: player oficial do Spotify ----------
const alvoSpotify = (url) => url.match(/(playlist|album|track|artist)[/:]([A-Za-z0-9]+)/)

export function MusicaWidget() {
  const alvo = alvoSpotify(musica.spotify || '')
  return (
    <div className="widget widget--musica">
      <p className="widget__rotulo">Tocando no meu fone</p>
      {alvo ? (
        <iframe
          title="Player do Spotify"
          src={`https://open.spotify.com/embed/${alvo[1]}/${alvo[2]}?utm_source=generator&theme=0`}
          width="100%"
          height="352"
          frameBorder="0"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      ) : (
        <p className="widget__sub">A playlist aparece aqui assim que o link for adicionado.</p>
      )}
    </div>
  )
}
