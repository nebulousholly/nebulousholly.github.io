import { useState } from 'react'
import { etapas } from '../data'

// O caminho do dado, da coleta à decisão. Cheio = já usei; tracejado = no radar.
export default function Stack() {
  const [filtro, setFiltro] = useState('todas')
  const [sel, setSel] = useState(null)

  const todas = etapas.flatMap((e) => e.ferramentas)
  const usadas = todas.filter((f) => f.onde.length)
  const atual = sel && todas.find((f) => f.nome === sel)

  return (
    <div className="pilha">
      <header className="pilha__cab">
        <div>
          <h2>Stack de dados</h2>
          <p className="cab__sub">O caminho do dado, da coleta à decisão, e onde já usei cada ferramenta.</p>
        </div>
        <div className="seg" role="group" aria-label="Mostrar">
          <button aria-pressed={filtro === 'todas'} onClick={() => setFiltro('todas')}>Mapa completo</button>
          <button aria-pressed={filtro === 'uso'} onClick={() => setFiltro('uso')}>Só o que uso</button>
        </div>
      </header>

      <div className="pilha__resumo">
        <p><strong>{usadas.length}</strong> de {todas.length} ferramentas do mapa já estão no meu dia a dia ou nos meus projetos.</p>
        <div className="pilha__trilho" aria-hidden="true">
          {etapas.map((e) => {
            const u = e.ferramentas.filter((f) => f.onde.length).length
            return (
              <span key={e.id} style={{ flexGrow: e.ferramentas.length }} title={`${e.nome}: ${u} de ${e.ferramentas.length}`}>
                <i style={{ width: `${(u / e.ferramentas.length) * 100}%` }} />
              </span>
            )
          })}
        </div>
        <p className="pilha__legenda"><i className="is-uso" /> Já uso <i /> No radar</p>
      </div>

      <ol className="pilha__etapas">
        {etapas.map((e, n) => {
          const lista = filtro === 'uso' ? e.ferramentas.filter((f) => f.onde.length) : e.ferramentas
          if (!lista.length) return null
          const u = e.ferramentas.filter((f) => f.onde.length).length
          return (
            <li key={e.id} className="etapa">
              <div className="etapa__cab">
                <span className="etapa__num">{n + 1}</span>
                <div>
                  <h3>{e.nome}</h3>
                  <p className="cab__sub">{e.resumo}</p>
                </div>
                <span className="etapa__conta">{u} de {e.ferramentas.length}</span>
              </div>
              <ul className="etapa__ferramentas">
                {lista.map((f) => (
                  <li key={f.nome}>
                    <button
                      className={`ferr${f.onde.length ? ' is-uso' : ''}${sel === f.nome ? ' is-sel' : ''}`}
                      aria-pressed={sel === f.nome}
                      onClick={() => setSel(sel === f.nome ? null : f.nome)}
                    >
                      {f.nome}
                      {f.onde.length > 0 && <small>{f.onde.length}</small>}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>

      <footer className={`pilha__detalhe${atual ? ' is-aberto' : ''}`} aria-live="polite">
        {atual ? (
          <>
            <strong>{atual.nome}</strong>
            <p>{atual.desc}</p>
            <p className="pilha__onde">
              {atual.onde.length ? <>Usei em: {atual.onde.join(', ')}</> : 'No radar: ainda não usei em trabalho ou projeto.'}
            </p>
          </>
        ) : (
          <p className="cab__sub">Clique numa ferramenta para ver o que ela faz e onde usei.</p>
        )}
      </footer>
    </div>
  )
}
