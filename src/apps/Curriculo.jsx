import { useState } from 'react'
import { perfil, sobre, experiencias, projetos, formacao, competencias, idiomas } from '../data'
import { mesAno } from '../util'

// Currículo para ler na tela, montado a partir de data.js. Sem download e sem telefone.
export default function Curriculo() {
  const [zoom, setZoom] = useState(1)
  return (
    <div className="leitor">
      <div className="leitor__barra">
        <span>Curriculo_Alexsander_Dias</span>
        <div className="seg" role="group" aria-label="Zoom">
          <button onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.1).toFixed(1)))} aria-label="Diminuir zoom">−</button>
          <button aria-pressed="false" onClick={() => setZoom(1)}>{Math.round(zoom * 100)}%</button>
          <button onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(1)))} aria-label="Aumentar zoom">+</button>
        </div>
      </div>
      <div className="leitor__mesa">
        <article className="folha" style={{ fontSize: `${13 * zoom}px` }}>
          <header className="folha__topo">
            <h2>{perfil.nome}</h2>
            <p>{perfil.titulo}, {perfil.cidade}</p>
            <p className="folha__contatos">{perfil.email} | linkedin.com/in/alexsanderdias | github.com/nebulousholly</p>
          </header>

          <h3>Resumo</h3>
          <p>{sobre[0]} {sobre[1]}</p>

          <h3>Experiência</h3>
          {experiencias.map((e) => (
            <div key={e.cargo + e.inicio} className="folha__item">
              <div className="folha__linha"><strong>{e.cargo}</strong><span>{mesAno(e.inicio)} a {e.fim ? mesAno(e.fim) : 'hoje'}</span></div>
              <p className="folha__sub">{e.empresa}, {e.tipo.toLowerCase()}</p>
              <ul>{e.pontos.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}

          <h3>Projetos</h3>
          {projetos.map((p) => (
            <div key={p.id} className="folha__item">
              <div className="folha__linha"><strong>{p.nome}</strong><span>{p.ano}</span></div>
              <p>{p.resumo} {p.stack.join(', ')}.</p>
            </div>
          ))}

          <h3>Formação</h3>
          {formacao.map((f) => (
            <div key={f.curso} className="folha__linha"><span><strong>{f.curso}</strong>, {f.instituicao}</span><span>{f.inicio} a {f.conclusao.slice(0, 4)}</span></div>
          ))}

          <h3>Competências</h3>
          {competencias.map((c) => <p key={c.area} className="folha__comp"><strong>{c.area}:</strong> {c.itens.join(', ')}</p>)}

          <h3>Idiomas</h3>
          <p>{idiomas.map((i) => `${i.idioma} (${i.nivel.toLowerCase()})`).join(', ')}</p>
        </article>
      </div>
    </div>
  )
}
