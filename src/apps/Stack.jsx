import { useState } from 'react'
import { minhaStack } from '../data'
import { IconeBusca } from '../Icons'

export default function Stack() {
  const [busca, setBusca] = useState('')
  const q = busca.trim().toLowerCase()
  const grupos = minhaStack
    .map((g) => ({ ...g, itens: g.itens.filter((i) => !q || i.nome.toLowerCase().includes(q)) }))
    .filter((g) => g.itens.length)
  const total = minhaStack.reduce((n, g) => n + g.itens.length, 0)

  return (
    <div className="lista-stack">
      <header className="lista-stack__cab">
        <h2>Stack</h2>
        <p className="cab__sub">{total} ferramentas que uso no trabalho, nos projetos e que estudei na faculdade</p>
        <label className="busca lista-stack__busca">
          <IconeBusca />
          <input type="search" placeholder="Buscar ferramenta" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar na stack" />
        </label>
      </header>

      {grupos.map((g) => (
        <section key={g.area} className="lista-stack__grupo">
          <h3>{g.area}</h3>
          <ul>
            {g.itens.map((i) => (
              <li key={i.nome}>
                <img className="lista-stack__logo" src={`./stack/${i.logo}.svg`} alt="" width="24" height="24" loading="lazy" />
                <span className="lista-stack__nome">{i.nome}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!grupos.length && <p className="vazio">Nada com “{busca}”.</p>}
    </div>
  )
}
