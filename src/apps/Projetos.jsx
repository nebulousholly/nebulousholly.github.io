import { useMemo, useState } from 'react'
import { projetos } from '../data'

export default function Projetos() {
  const [busca, setBusca] = useState('')
  const [selId, setSelId] = useState(projetos[0].id)

  const lista = useMemo(() => {
    const q = busca.trim().toLowerCase()
    if (!q) return projetos
    return projetos.filter((p) => [p.nome, p.resumo, p.categoria, ...p.stack].join(' ').toLowerCase().includes(q))
  }, [busca])

  const sel = lista.find((p) => p.id === selId) ?? lista[0]

  return (
    <div className="projetos">
      <div className="projetos__lista">
        <input
          className="campo"
          type="search"
          placeholder="Buscar por nome ou tecnologia"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          aria-label="Buscar projetos"
        />
        <ul role="listbox" aria-label="Projetos">
          {lista.map((p) => (
            <li key={p.id}>
              <button
                role="option"
                aria-selected={sel?.id === p.id}
                className={`projetos__item${sel?.id === p.id ? ' is-sel' : ''}`}
                onClick={() => setSelId(p.id)}
              >
                <span className="projetos__nome">{p.nome}</span>
                <span className="projetos__resumo">{p.resumo}</span>
              </button>
            </li>
          ))}
          {lista.length === 0 && <li className="vazio">Nenhum projeto usa “{busca}”. Tente Python ou SQL.</li>}
        </ul>
      </div>

      {sel && (
        <article className="projetos__detalhe" aria-live="polite">
          <p className="meta">{sel.categoria}, {sel.ano}</p>
          <h2>{sel.nome}</h2>
          <h3>O problema</h3>
          <p>{sel.problema}</p>
          <h3>O que eu fiz</h3>
          <p>{sel.solucao}</p>
          <ul className="chips" aria-label="Tecnologias">
            {sel.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
          {sel.link
            ? <a className="botao" href={sel.link} target="_blank" rel="noreferrer">Ver código no GitHub</a>
            : <p className="nota">Código privado. Posso mostrar numa conversa.</p>}
        </article>
      )}
    </div>
  )
}
