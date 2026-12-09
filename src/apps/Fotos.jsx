import { useEffect, useState } from 'react'
import { fotos } from '../data'

export default function Fotos() {
  const [aberta, setAberta] = useState(null)

  useEffect(() => {
    if (aberta === null) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setAberta((i) => (i + 1) % fotos.length)
      if (e.key === 'ArrowLeft') setAberta((i) => (i - 1 + fotos.length) % fotos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberta])

  if (fotos.length === 0) {
    return (
      <div className="vazio-grande">
        <h2>Fotos</h2>
        <p>As fotos chegam em breve.</p>
      </div>
    )
  }

  if (aberta !== null) {
    const f = fotos[aberta]
    return (
      <figure className="foto-aberta">
        <button className="botao-claro" onClick={() => setAberta(null)}>Voltar para a galeria</button>
        <img src={f.src} alt={`Foto ${aberta + 1}`} />
        <figcaption><span>{aberta + 1} de {fotos.length}, use as setas</span></figcaption>
      </figure>
    )
  }

  return (
    <div>
      <header className="cab cab--sem-borda">
        <h2>Fotos</h2>
        <p className="cab__sub">{fotos.length} {fotos.length === 1 ? 'foto' : 'fotos'}</p>
      </header>
      <ul className="galeria">
        {fotos.map((f, i) => (
          <li key={f.src}>
            <button onClick={() => setAberta(i)} aria-label={`Abrir foto ${i + 1}`}>
              <img src={f.src} alt="" loading="lazy" style={f.posicao ? { objectPosition: f.posicao } : undefined} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
