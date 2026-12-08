import { useState } from 'react'
import { perfil } from './data'

// Mostra public/foto.jpg; se a foto não existir, mostra as iniciais.
export default function Avatar({ tamanho = 64 }) {
  const [erro, setErro] = useState(false)
  const iniciais = perfil.nome.split(' ').map((p) => p[0]).slice(0, 2).join('')
  return (
    <span className="avatar" style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.36 }}>
      {erro
        ? <span aria-hidden="true">{iniciais}</span>
        : <img src={perfil.foto} alt={`Foto de ${perfil.nome}`} onError={() => setErro(true)} />}
    </span>
  )
}
