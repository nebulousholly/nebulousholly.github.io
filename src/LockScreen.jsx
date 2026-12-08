import { useEffect, useRef } from 'react'
import { perfil } from './data'
import Avatar from './Avatar'
import useRelogio from './useRelogio'
import { IconeCadeado } from './Icons'

export default function LockScreen({ onEntrar, saindo }) {
  const agora = useRelogio()
  const botao = useRef(null)

  useEffect(() => {
    botao.current?.focus({ preventScroll: true })
    const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') onEntrar() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onEntrar])

  return (
    <section className={`lock${saindo ? ' is-saindo' : ''}`} onClick={onEntrar} aria-label="Tela inicial">
      <div className="lock__hora">
        <p className="lock__data">{agora.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}</p>
        <p className="lock__relogio">{agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
      </div>
      <div className="lock__usuario">
        <Avatar tamanho={64} />
        <h1>{perfil.nome}</h1>
        <p className="lock__cargo">{perfil.titulo}</p>
        <button ref={botao} className="lock__botao" onClick={(e) => { e.stopPropagation(); onEntrar() }}>
          <IconeCadeado /> Clique para entrar
        </button>
      </div>
      <p className="lock__dica">Clique em qualquer lugar ou aperte Enter</p>
    </section>
  )
}
