import { useCallback, useEffect, useState } from 'react'
import { APPS, appPorId } from './apps'
import { icones, IconeGitHub, IconeLinkedIn } from './Icons'
import Janela from './Janela'
import { BrtWidget } from './apps/Brt'
import { perfil, experiencias, projetos, competencias } from './data'
import useRelogio from './useRelogio'
import Avatar from './Avatar'

let zTopo = 10

function posicaoInicial(app, n) {
  const w = Math.min(app.w, window.innerWidth - 24)
  const h = Math.min(app.h, window.innerHeight - 110)
  const x = Math.max(12, (window.innerWidth - w) / 2 + (n % 5) * 28 - 56)
  const y = Math.max(40, (window.innerHeight - h) / 2 - 30 + (n % 5) * 24)
  return { x, y }
}

export default function Desktop({ inicial = 'sobre' }) {
  const agora = useRelogio()
  const [janelas, setJanelas] = useState({}) // id -> {x,y,z,min,max}
  const [ativa, setAtiva] = useState(null)

  const abrir = useCallback((id) => {
    setJanelas((js) => {
      const atual = js[id]
      const z = ++zTopo
      if (atual) return { ...js, [id]: { ...atual, z, min: false } }
      return { ...js, [id]: { ...posicaoInicial(appPorId[id], Object.keys(js).length), z, min: false, max: false } }
    })
    setAtiva(id)
  }, [])

  useEffect(() => { if (inicial) abrir(inicial) }, [inicial, abrir])

  const atualizar = (id, mud) => setJanelas((js) => ({ ...js, [id]: { ...js[id], ...mud } }))
  const fechar = (id) => { setJanelas((js) => { const n = { ...js }; delete n[id]; return n }); setAtiva(null) }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && ativa) fechar(ativa) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ativa])


  return (
    <div className="desktop">
      <header className="menubar">
        <span className="menubar__marca">{perfil.nome}</span>
        <nav className="menubar__menu" aria-label="Atalhos">
          <button onClick={() => abrir('projetos')}>Projetos</button>
          <button onClick={() => abrir('terminal')}>Terminal</button>
          <button onClick={() => abrir('contato')}>Contato</button>
        </nav>
        <span className="menubar__dir">
          <a href={perfil.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconeLinkedIn /></a>
          <a href={perfil.github} target="_blank" rel="noreferrer" aria-label="GitHub"><IconeGitHub /></a>
          <time>{agora.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })} {agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</time>
        </span>
      </header>

      <div className="desktop__corpo">
        <section className="cartao-apresentacao" aria-label="Apresentação">
          <Avatar tamanho={64} />
          <div>
            <h1>{perfil.nome}</h1>
            <p>{perfil.titulo} no {perfil.cidade}. {perfil.frase}</p>
            <button className="link" onClick={() => abrir('sobre')}>Ler mais sobre mim</button>
          </div>
        </section>

        <ul className="icones" aria-label="Aplicativos">
          {APPS.map((a) => (
            <li key={a.id}>
              <button className="icone" onClick={() => abrir(a.id)}>
                {icones[a.id]}
                <span>{a.nome}</span>
              </button>
            </li>
          ))}
        </ul>

        <aside className="widgets" aria-label="Widgets">
          <BrtWidget onAbrir={() => abrir('brt')} />
          <div className="widget">
            <span className="widget__titulo">Em números</span>
            <dl className="numeros">
              <div><dt>projetos publicados</dt><dd>{projetos.length}</dd></div>
              <div><dt>empresas</dt><dd>{new Set(experiencias.map((e) => e.empresa)).size}</dd></div>
              <div><dt>competências</dt><dd>{competencias.reduce((n, c) => n + c.itens.length, 0)}</dd></div>
            </dl>
          </div>
          <button className="widget widget--sql" onClick={() => abrir('terminal')}>
            <span className="widget__titulo">Experimente</span>
            <code>SELECT * FROM projetos;</code>
            <span className="nota">Abre um terminal SQL com meus dados.</span>
          </button>
        </aside>
      </div>

      {Object.entries(janelas).map(([id, est]) => !est.min && (
        <Janela
          key={id}
          app={appPorId[id]}
          estado={est}
          ativa={ativa === id}
          onFoco={() => { if (ativa !== id || est.z !== zTopo) { atualizar(id, { z: ++zTopo }); setAtiva(id) } }}
          onFechar={() => fechar(id)}
          onMinimizar={() => { atualizar(id, { min: true }); setAtiva(null) }}
          onMaximizar={() => atualizar(id, { max: !est.max })}
          onMover={(x, y) => atualizar(id, { x, y })}
        />
      ))}

      <nav className="dock" aria-label="Dock">
        {APPS.map((a) => (
          <button key={a.id} className={`dock__item${janelas[a.id] ? ' is-aberto' : ''}`} onClick={() => abrir(a.id)} aria-label={`Abrir ${a.nome}`}>
            {icones[a.id]}
            <span className="dock__dica" aria-hidden="true">{a.nome}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
