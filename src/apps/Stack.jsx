import { useState } from 'react'
import { stack } from '../data'

// Cada ferramenta com os lugares onde já foi usada. A barra mostra em quantos lugares.
export default function Stack() {
  const areas = [...new Set(stack.map((s) => s.area))]
  const [area, setArea] = useState('Todas')
  const max = Math.max(...stack.map((s) => s.onde.length))
  const lista = (area === 'Todas' ? stack : stack.filter((s) => s.area === area)).toSorted((a, b) => b.onde.length - a.onde.length)

  return (
    <div>
      <h2>Stack</h2>
      <p className="cab__sub">Ferramentas que uso e onde já usei cada uma</p>
      <div className="seg seg--rolavel" role="group" aria-label="Filtrar por área">
        {['Todas', ...areas].map((a) => <button key={a} aria-pressed={area === a} onClick={() => setArea(a)}>{a}</button>)}
      </div>
      <ul className="stack">
        {lista.map((s) => (
          <li key={s.nome}>
            <div className="stack__topo">
              <strong>{s.nome}</strong>
              <span className="cab__sub">{s.onde.length} {s.onde.length === 1 ? 'lugar' : 'lugares'}</span>
            </div>
            <span className="stack__barra"><span style={{ width: `${(s.onde.length / max) * 100}%` }} /></span>
            <p className="stack__onde">{s.onde.join(', ')}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
