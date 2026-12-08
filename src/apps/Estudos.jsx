import { useState } from 'react'
import { estudos } from '../data'

// No estilo de um app de notas: lista à esquerda, nota aberta à direita.
export default function Estudos() {
  const [sel, setSel] = useState(0)
  const nota = estudos[sel]
  return (
    <div className="notas">
      <ul className="notas__lista" aria-label="Notas">
        {estudos.map((e, i) => (
          <li key={e.titulo}>
            <button className={i === sel ? 'is-sel' : ''} aria-current={i === sel} onClick={() => setSel(i)}>
              <strong>{e.titulo}</strong>
              <span>{e.texto}</span>
            </button>
          </li>
        ))}
      </ul>
      <article className="notas__folha">
        <p className="notas__data">{new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        <h2>{nota.titulo}</h2>
        <p>{nota.texto}</p>
      </article>
    </div>
  )
}
