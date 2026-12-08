import { useEffect, useRef } from 'react'
import { perfil } from './data'
import Avatar from './Avatar'
import useRelogio from './useRelogio'

export default function LockScreen({ onEntrar, saindo }) {
  const agora = useRelogio()
  const botao = useRef(null)

  useEffect(() => {
    botao.current?.focus()
    const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') onEntrar() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onEntrar])

  return (
    <section className={`lock${saindo ? ' is-saindo' : ''}`} onClick={onEntrar} aria-label="Tela inicial">
      <div className="lock__hora">
        <p className="lock__data">{agora.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}, {perfil.cidade}</p>
        <p className="lock__relogio">{agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
      </div>
      <div className="lock__usuario">
        <Avatar tamanho={84} />
        <h1>{perfil.nome}</h1>
        <p>{perfil.titulo}. {perfil.frase}</p>
        <button ref={botao} className="botao botao--grande" onClick={(e) => { e.stopPropagation(); onEntrar() }}>
          Entrar no portfólio
        </button>
      </div>
    </section>
  )
}
