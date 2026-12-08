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
