import { useState } from 'react'
import {
  siPostgresql, siSqlite, siPandas, siNumpy, siJupyter, siPython, siN8n, siFastapi, siOpenapiinitiative, siScikitlearn,
  siJavascript, siTypescript, siReact, siNextdotjs, siNodedotjs, siPrisma, siHtml5, siLeaflet,
  siGit, siGithub, siGithubactions, siDocker, siUml, siScrumalliance, siShopee, siTiktok,
} from 'simple-icons'
import { minhaStack } from '../data'
import { IconeBusca } from '../Icons'

const LOGOS = {
  postgresql: siPostgresql, sqlite: siSqlite, pandas: siPandas, numpy: siNumpy, jupyter: siJupyter, python: siPython,
  n8n: siN8n, fastapi: siFastapi, openapiinitiative: siOpenapiinitiative, scikitlearn: siScikitlearn,
  javascript: siJavascript, typescript: siTypescript, react: siReact, nextdotjs: siNextdotjs, nodedotjs: siNodedotjs,
  prisma: siPrisma, html5: siHtml5, leaflet: siLeaflet, git: siGit, github: siGithub, githubactions: siGithubactions,
  docker: siDocker, uml: siUml, scrumalliance: siScrumalliance, shopee: siShopee, tiktok: siTiktok,
}

// Ícone no estilo dos Ajustes do Mac: quadrado arredondado com o logo em branco sobre a cor da marca.
function Logo({ item }) {
  const icone = item.logo && LOGOS[item.logo]
  const cor = icone ? `#${icone.hex}` : item.cor
  return (
    <span className="lista-stack__logo" style={{ background: item.fundo || cor }} aria-hidden="true">
      {icone
        ? <svg viewBox="0 0 24 24"><path d={icone.path} fill="#fff" /></svg>
        : <b style={{ color: item.fundo ? item.cor : '#fff' }}>{item.sigla}</b>}
    </span>
  )
}

export default function Stack() {
  const [busca, setBusca] = useState('')
  const q = busca.trim().toLowerCase()
  const grupos = minhaStack
    .map((g) => ({ ...g, itens: g.itens.filter((i) => !q || `${i.nome} ${i.onde.join(' ')}`.toLowerCase().includes(q)) }))
    .filter((g) => g.itens.length)
  const total = minhaStack.reduce((n, g) => n + g.itens.length, 0)

  return (
    <div className="lista-stack">
      <header className="lista-stack__cab">
        <h2>Stack</h2>
        <p className="cab__sub">{total} ferramentas que uso no trabalho, nos projetos e que estudei na faculdade</p>
        <label className="busca lista-stack__busca">
          <IconeBusca />
          <input type="search" placeholder="Buscar ferramenta ou lugar" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar na stack" />
        </label>
      </header>

      {grupos.map((g) => (
        <section key={g.area} className="lista-stack__grupo">
          <h3>{g.area}</h3>
          <ul>
            {g.itens.map((i) => (
              <li key={i.nome}>
                <Logo item={i} />
                <span className="lista-stack__nome">{i.nome}</span>
                <span className="lista-stack__onde">{i.onde.join(', ')}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!grupos.length && <p className="vazio">Nada com “{busca}”.</p>}
    </div>
  )
}
