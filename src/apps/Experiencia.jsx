import { experiencias } from '../data'
import { mesAno, duracao } from '../util'

export default function Experiencia() {
  return (
    <ol className="linha-tempo">
      {experiencias.map((e) => (
        <li key={e.cargo + e.inicio} className={e.fim ? '' : 'is-atual'}>
          <div className="linha-tempo__quando">
            {mesAno(e.inicio)} a {e.fim ? mesAno(e.fim) : 'hoje'}
            <span>{duracao(e.inicio, e.fim)}</span>
          </div>
          <div className="linha-tempo__corpo">
            <h3>{e.cargo}</h3>
            <p className="meta">{e.empresa}, {e.tipo.toLowerCase()}</p>
            <ul>{e.pontos.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </li>
      ))}
    </ol>
  )
}
