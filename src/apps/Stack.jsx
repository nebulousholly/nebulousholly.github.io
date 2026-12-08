import { useState } from 'react'
import { etapas } from '../data'

// Tabela periódica dos dados: cada ferramenta é um "elemento", colorido pela etapa.
// Cheio = já usei; apagado = no radar.
const todas = etapas.flatMap((e) => e.ferramentas.map((f) => ({ ...f, etapa: e })))
todas.forEach((f, i) => { f.n = i + 1 })
const usadas = todas.filter((f) => f.onde.length)

function Elemento({ f, grande, sel, onClick }) {
  const uso = f.onde.length > 0
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      className={`elem${uso ? ' is-uso' : ''}${grande ? ' elem--grande' : ''}${sel ? ' is-sel' : ''}`}
      style={{ '--c': f.etapa.cor }}
      onClick={onClick}
      aria-pressed={onClick ? sel : undefined}
      aria-label={onClick ? `${f.nome}${uso ? `, usei em ${f.onde.length} lugares` : ', no radar'}` : undefined}
    >
      <span className="elem__n">{f.n}</span>
      {uso && <span className="elem__uso">{f.onde.length}</span>}
      <span className="elem__sim">{f.sim}</span>
      <span className="elem__nome">{f.nome}</span>
    </Tag>
  )
}

export default function Stack() {
  const [etapa, setEtapa] = useState('todas')
  const [soUso, setSoUso] = useState(false)
  const [sel, setSel] = useState('Python')

  const lista = todas.filter((f) => (etapa === 'todas' || f.etapa.id === etapa) && (!soUso || f.onde.length))
  const atual = todas.find((f) => f.nome === sel)

  return (
    <div className="tabela">
      <header className="tabela__cab">
        <div>
          <h2>Stack de dados</h2>
          <p className="cab__sub">{usadas.length} de {todas.length} ferramentas de analista de dados já estão no meu dia a dia.</p>
        </div>
        <label className="tabela__so">
          <input type="checkbox" checked={soUso} onChange={(e) => setSoUso(e.target.checked)} />
          Só o que uso
        </label>
      </header>

      <div className="tabela__etapas" role="group" aria-label="Etapa">
        <button aria-pressed={etapa === 'todas'} onClick={() => setEtapa('todas')}>Todas</button>
        {etapas.map((e) => (
          <button key={e.id} aria-pressed={etapa === e.id} style={{ '--c': e.cor }} onClick={() => setEtapa(e.id)}>
            <i aria-hidden="true" />{e.nome}
          </button>
        ))}
      </div>

      <div className="tabela__corpo">
        <div className="tabela__grade">
          {lista.map((f) => <Elemento key={f.nome} f={f} sel={sel === f.nome} onClick={() => setSel(f.nome)} />)}
        </div>

        {atual && (
          <aside className="tabela__ficha" style={{ '--c': atual.etapa.cor }}>
            <Elemento f={atual} grande />
            <div>
              <p className="tabela__etapa">{atual.etapa.nome}</p>
              <h3>{atual.nome}</h3>
              <p>{atual.desc}</p>
              {atual.onde.length ? (
                <>
                  <p className="tabela__rotulo">Onde usei</p>
                  <ul className="tabela__onde">{atual.onde.map((o) => <li key={o}>{o}</li>)}</ul>
                </>
              ) : (
                <p className="tabela__radar">No radar: ainda não usei em trabalho ou projeto.</p>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
