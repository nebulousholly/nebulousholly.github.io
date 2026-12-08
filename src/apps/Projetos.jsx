import { useMemo, useState } from 'react'
import { projetos } from '../data'
import { IconeBusca, IconeSeta } from '../Icons'

const ORDENS = [
  { id: 'recentes', rotulo: 'Recentes', fn: (a, b) => b.ano - a.ano },
  { id: 'nome', rotulo: 'Nome', fn: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR') },
  { id: 'area', rotulo: 'Área', fn: (a, b) => a.categoria.localeCompare(b.categoria, 'pt-BR') },
]

export default function Projetos() {
  const [busca, setBusca] = useState('')
  const [ordem, setOrdem] = useState('recentes')
  const [selId, setSelId] = useState(projetos[0].id)

  const lista = useMemo(() => {
    const q = busca.trim().toLowerCase()
    const f = q ? projetos.filter((p) => [p.nome, p.resumo, p.categoria, ...p.stack].join(' ').toLowerCase().includes(q)) : projetos
    return [...f].sort(ORDENS.find((o) => o.id === ordem).fn)
  }, [busca, ordem])

  const sel = lista.find((p) => p.id === selId) ?? lista[0]
  const abrirLink = (p) => p.link && window.open(p.link, '_blank', 'noopener')

  return (
    <div className="projetos">
      <header className="cab">
        <h2>Projetos</h2>
        <p className="cab__sub">{projetos.length} projetos, código no GitHub</p>
        <div className="projetos__ferramentas">
          <label className="busca">
            <IconeBusca />
            <input type="search" placeholder="Buscar por nome ou tecnologia..." value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar projetos" />
          </label>
          <div className="seg" role="group" aria-label="Ordenar">
            {ORDENS.map((o) => (
              <button key={o.id} aria-pressed={ordem === o.id} onClick={() => setOrdem(o.id)}>{o.rotulo}</button>
            ))}
          </div>
        </div>
      </header>

      <div className="projetos__corpo">
        <ul className="projetos__lista" role="listbox" aria-label="Projetos">
          {lista.map((p) => (
            <li key={p.id}>
              <button
                role="option"
                aria-selected={sel?.id === p.id}
                className={`projetos__item${sel?.id === p.id ? ' is-sel' : ''}`}
                onClick={() => setSelId(p.id)}
                onDoubleClick={() => abrirLink(p)}
              >
                <span className="projetos__nome">{p.nome} <span className="estrela" aria-hidden="true">★</span></span>
                <span className="projetos__resumo">{p.resumo}</span>
              </button>
            </li>
          ))}
          {lista.length === 0 && <li className="vazio">Nenhum projeto com “{busca}”. Tente Python ou SQL.</li>}
        </ul>

        {sel && (
          <article className="destaque" aria-live="polite">
            <p className="destaque__rotulo">Projeto em destaque</p>
            <h3>{sel.nome}</h3>
            <p>{sel.solucao}</p>
            <dl className="destaque__dados">
              <div><dt>Stack</dt><dd>{sel.stack.join(', ')}</dd></div>
              <div><dt>Área</dt><dd>{sel.categoria}</dd></div>
              <div><dt>Ano</dt><dd>{sel.ano}</dd></div>
            </dl>
            {sel.link
              ? <a className="botao-escuro" href={sel.link} target="_blank" rel="noreferrer">Abrir no GitHub <IconeSeta /></a>
              : <p className="nota">Código privado. Posso mostrar numa conversa.</p>}
            {sel.link && <p className="nota">Clique duas vezes num projeto para abrir direto.</p>}
          </article>
        )}
      </div>
    </div>
  )
}
