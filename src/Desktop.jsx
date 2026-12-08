import { useCallback, useEffect, useRef, useState } from 'react'
import { APPS, appPorId } from './apps'
import { icones, IconeEmail, IconeGitHub, IconeLinkedIn, Logo } from './Icons'
import Janela from './Janela'
import { ClimaWidget, EstacaoWidget, MusicaWidget, TemaWidget } from './Widgets'
import { perfil } from './data'
import useRelogio from './useRelogio'
import Avatar from './Avatar'
import { Sistema, useSistema } from './contexto'

let zTopo = 1000 // acima do véu (900) que desfoca o fundo

function posicaoInicial(app, n) {
  const w = Math.min(app.w, window.innerWidth - 24)
  const h = Math.min(app.h, window.innerHeight - 130)
  return {
    x: Math.max(12, (window.innerWidth - w) / 2 + (n % 4) * 26),
    y: Math.max(44, (window.innerHeight - h) / 2 - 40 + (n % 4) * 22),
  }
}

function Menu({ rotulo, itens, aberto, setAberto }) {
  return (
    <div className="menu">
      <button
        className={`menu__botao${aberto === rotulo ? ' is-aberto' : ''}`}
        aria-haspopup="menu"
        aria-expanded={aberto === rotulo}
        onClick={(e) => { e.stopPropagation(); setAberto(aberto === rotulo ? null : rotulo) }}
        onMouseEnter={() => aberto && setAberto(rotulo)}
      >
        {rotulo}
      </button>
      {aberto === rotulo && (
        <ul className="menu__lista" role="menu">
          {itens.map((it, i) => it === '-'
            ? <li key={i} className="menu__sep" role="separator" />
            : (
              <li key={it.rotulo} role="none">
                <button role="menuitem" onClick={() => { setAberto(null); it.acao() }}>
                  {it.rotulo}{it.atalho && <kbd>{it.atalho}</kbd>}
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  )
}

export default function Desktop({ tema, setTema, onBloquear, onJanelas }) {
  const agora = useRelogio()
  const [janelas, setJanelas] = useState({}) // id -> {x,y,z,min,max}
  const [ativa, setAtiva] = useState(null)
  const [selecionado, setSelecionado] = useState(null)
  const [menu, setMenu] = useState(null)
  const corpo = useRef(null)
  const sistema = useSistema()

  const abrir = useCallback((id) => {
    setJanelas((js) => {
      const z = ++zTopo
      if (js[id]) return { ...js, [id]: { ...js[id], z, min: false } }
      return { ...js, [id]: { ...posicaoInicial(appPorId[id], Object.keys(js).length), z, min: false, max: false } }
    })
    setAtiva(id)
  }, [])

  const atualizar = (id, mud) => setJanelas((js) => ({ ...js, [id]: { ...js[id], ...mud } }))
  const fechar = useCallback((id) => {
    setJanelas((js) => { const n = { ...js }; delete n[id]; return n })
    setAtiva(null)
  }, [])

  const visiveis = Object.entries(janelas).filter(([, e]) => !e.min)
  const topo = visiveis.reduce((m, [id, e]) => (!m || e.z > janelas[m].z ? id : m), null)

  useEffect(() => { onJanelas(visiveis.length > 0) }, [visiveis.length, onJanelas])

  // Tela redimensionada ou zoom do navegador: as janelas encolhem e voltam para dentro da tela.
  useEffect(() => {
    let quadro = 0
    const ajustar = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => setJanelas((js) => {
        const n = {}
        for (const [id, e] of Object.entries(js)) {
          const app = appPorId[id]
          const w = Math.min(app.w, window.innerWidth - 24)
          const h = Math.min(app.h, window.innerHeight - 130)
          n[id] = {
            ...e,
            x: Math.max(12, Math.min(e.x, window.innerWidth - w - 12)),
            y: Math.max(36, Math.min(e.y, window.innerHeight - h - 90)),
          }
        }
        return n
      }))
    }
    window.addEventListener('resize', ajustar)
    return () => { window.removeEventListener('resize', ajustar); cancelAnimationFrame(quadro) }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { if (menu) setMenu(null); else if (topo) fechar(topo) }
    }
    const onClick = () => setMenu(null)
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('click', onClick) }
  }, [menu, topo, fechar])

  const menus = {
    Arquivo: [
      { rotulo: 'Novo terminal SQL', acao: () => abrir('terminal') },
      { rotulo: 'Fechar janela', atalho: 'Esc', acao: () => topo && fechar(topo) },
      { rotulo: 'Fechar todas as janelas', acao: () => { setJanelas({}); setAtiva(null) } },
      '-',
      { rotulo: 'Bloquear tela', acao: onBloquear },
    ],
    Ir: APPS.map((a) => ({ rotulo: a.nome, acao: () => abrir(a.id) })),
    Ajuda: [
      { rotulo: 'Como navegar', acao: () => abrir('ajuda') },
      { rotulo: 'Ver meu LinkedIn', acao: () => window.open(perfil.linkedin, '_blank', 'noopener') },
      { rotulo: 'Ver meu GitHub', acao: () => window.open(perfil.github, '_blank', 'noopener') },
    ],
  }

  return (
    <Sistema.Provider value={{ ...sistema, abrir }}>
    <div className="desktop">
      <header className="menubar">
        <span className="menubar__marca"><Logo /> {perfil.nome}</span>
        <nav className="menubar__menus" aria-label="Menus">
          {Object.entries(menus).map(([r, itens]) => <Menu key={r} rotulo={r} itens={itens} aberto={menu} setAberto={setMenu} />)}
        </nav>
        <span className="menubar__dir">
          <a href={perfil.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconeLinkedIn /></a>
          <a href={perfil.github} target="_blank" rel="noreferrer" aria-label="GitHub"><IconeGitHub /></a>
          <button onClick={() => abrir('contato')} aria-label="Contato por e-mail"><IconeEmail /></button>
          <time>{agora.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}&nbsp;&nbsp;{agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</time>
        </span>
      </header>

      <div className={`desktop__corpo${visiveis.length ? ' is-desfocado' : ''}`} ref={corpo} onClick={() => setSelecionado(null)}>
        <div className="desktop__esq">
          <section className="bio" aria-label="Apresentação">
            <Avatar tamanho={92} />
            <div>
              <p className="bio__cargo">{perfil.titulo}</p>
              <p className="bio__texto">{perfil.bio}</p>
              <button className="bio__mais" onClick={(e) => { e.stopPropagation(); abrir('sobre') }}>Mais sobre mim <span aria-hidden="true">→</span></button>
            </div>
          </section>

          <ul className="icones" aria-label="Aplicativos. Clique duas vezes para abrir.">
            {APPS.filter((a) => a.id !== 'lixeira').map((a) => (
              <li key={a.id}>
                <button
                  className={`icone${selecionado === a.id ? ' is-sel' : ''}`}
                  onClick={(e) => { e.stopPropagation(); setSelecionado(a.id) }}
                  onDoubleClick={() => abrir(a.id)}
                  onKeyDown={(e) => { if (e.key === 'Enter') abrir(a.id) }}
                >
                  {icones[a.id]}
                  <span>{a.nome}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <aside className="widgets" aria-label="Widgets">
          <TemaWidget tema={tema} setTema={setTema} />
          <ClimaWidget />
          <EstacaoWidget onAbrir={() => abrir('livebus')} />
          <MusicaWidget />
        </aside>

        <p className="rodape">© 2026 {perfil.nome}, {perfil.cidade}</p>
      </div>

      {visiveis.length > 0 && <div className="veu" onClick={() => topo && fechar(topo)} aria-hidden="true" />}

      {visiveis.map(([id, est]) => (
        <Janela
          key={id}
          app={appPorId[id]}
          estado={est}
          ativa={ativa === id}
          onFoco={() => { if (est.z !== zTopo) { atualizar(id, { z: ++zTopo }); setAtiva(id) } }}
          onFechar={() => fechar(id)}
          onMinimizar={() => { atualizar(id, { min: true }); setAtiva(null) }}
          onMaximizar={() => atualizar(id, { max: !est.max })}
          onMover={(x, y) => atualizar(id, { x, y })}
          abrir={abrir}
        />
      ))}

      <nav className="dock" aria-label="Dock">
        {APPS.filter((a) => !a.noDock).map((a) => (
          <button key={a.id} className={`dock__item${janelas[a.id] ? ' is-aberto' : ''}`} onClick={() => abrir(a.id)} aria-label={`Abrir ${a.nome}`}>
            {icones[a.id]}
            <span className="dock__dica" aria-hidden="true">{a.nome}</span>
          </button>
        ))}
        <span className="dock__sep" aria-hidden="true" />
        <button className={`dock__item${janelas.lixeira ? ' is-aberto' : ''}`} onClick={() => abrir('lixeira')} aria-label="Abrir Lixeira">
          {icones.lixeira}
          <span className="dock__dica" aria-hidden="true">Lixeira</span>
        </button>
      </nav>
    </div>
    </Sistema.Provider>
  )
}
