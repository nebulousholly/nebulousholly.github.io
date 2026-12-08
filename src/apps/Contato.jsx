import { useState } from 'react'
import { perfil } from '../data'
import { IconeGitHub, IconeLinkedIn } from '../Icons'

export default function Contato() {
  const [copiado, setCopiado] = useState(false)
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2200)
    } catch {
      window.location.href = `mailto:${perfil.email}`
    }
  }
  return (
    <div className="contato">
      <h2>Vamos conversar</h2>
      <p>{perfil.disponibilidade}</p>
      <div className="contato__linhas">
        <a className="contato__linha" href={perfil.linkedin} target="_blank" rel="noreferrer">
          <IconeLinkedIn /> <span>LinkedIn</span><small>linkedin.com/in/alexsanderdias</small>
        </a>
        <a className="contato__linha" href={perfil.github} target="_blank" rel="noreferrer">
          <IconeGitHub /> <span>GitHub</span><small>github.com/nebulousholly</small>
        </a>
        <div className="contato__linha">
          <span aria-hidden="true">@</span> <span>E-mail</span><small>{perfil.email}</small>
          <button className="botao botao--pequeno" onClick={copiar}>{copiado ? 'Copiado' : 'Copiar e-mail'}</button>
        </div>
      </div>
      <p className="nota" role="status">{copiado ? 'E-mail copiado para a área de transferência.' : ''}</p>
    </div>
  )
}
