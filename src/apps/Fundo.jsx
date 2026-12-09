import { TEMAS } from '../temas'
import { fotos } from '../data'
import { useSistema } from '../contexto'

// Escolhe o papel de parede: o fluido gerado por código (na cor de cada tema) ou uma das fotos.
export default function Fundo() {
  const { tema, setTema, fundo, setFundo } = useSistema()
  return (
    <div>
      <h2>Plano de fundo</h2>
      <p className="cab__sub">O fluido é desenhado por código a cada visita. Escolher um deles também troca a cor do sistema.</p>

      <h3>Fluido</h3>
      <ul className="fundos">
        {TEMAS.map((t) => {
          const [a, b, c] = [t.fundo, t.meio, t.luz].map((x) => `rgb(${x.join(',')})`)
          const sel = !fundo && tema.id === t.id
          return (
            <li key={t.id}>
              <button aria-pressed={sel} className={sel ? 'is-sel' : ''} onClick={() => { setFundo(null); setTema(t.id) }}>
                <span className="fundos__amostra" style={{ background: `radial-gradient(120% 90% at 70% 30%, ${b} 0%, ${a} 60%), ${a}` }}>
                  <svg viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true"><path d="M-5 48C20 20 35 58 55 30S85 8 105 22" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" /></svg>
                </span>
                <span>{t.nome}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <h3>Fotos</h3>
      {fotos.length === 0
        ? <p className="nota">Quando houver fotos no app Fotos, elas aparecem aqui para virar papel de parede.</p>
        : (
          <ul className="fundos">
            {fotos.map((f, i) => (
              <li key={f.src}>
                <button aria-pressed={fundo === f.src} className={fundo === f.src ? 'is-sel' : ''} onClick={() => setFundo(f.src)}>
                  <span className="fundos__amostra"><img src={f.src} alt="" /></span>
                  <span>Foto {i + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
    </div>
  )
}
