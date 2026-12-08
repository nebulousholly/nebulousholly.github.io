import { estudos } from '../data'

const ICONES = {
  dados: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19V9M9.3 19V5M14.7 19v-7M20 19V8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
  automacao: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
}

export default function Estudos() {
  return (
    <div className="estudos">
      <header>
        <h2>Estudando agora</h2>
        <p className="cab__sub">Formado em Engenharia de Software, sigo estudando.</p>
      </header>
      <ul className="estudos__lista">
        {estudos.map((e) => (
          <li key={e.titulo} className={`estudo estudo--${e.icone}`}>
            <span className="estudo__icone">{ICONES[e.icone]}</span>
            <div className="estudo__corpo">
              <div className="estudo__topo">
                <span className="estudo__tipo">{e.tipo}</span>
                <span className="estudo__status"><i />Em andamento</span>
              </div>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
              <ul className="estudo__temas">{e.temas.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
