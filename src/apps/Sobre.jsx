import { perfil, sobre, competencias, formacao } from '../data'
import Avatar from '../Avatar'

export default function Sobre() {
  return (
    <div className="sobre">
      <header className="sobre__topo">
        <Avatar tamanho={72} />
        <div>
          <h2>{perfil.nome}</h2>
          <p className="meta">{perfil.titulo} no {perfil.cidade}</p>
        </div>
      </header>
      {sobre.map((p, i) => <p key={i}>{p}</p>)}

      <h3>Competências</h3>
      <dl className="competencias">
        {competencias.map((c) => (
          <div key={c.area}>
            <dt>{c.area}</dt>
            <dd><ul className="chips">{c.itens.map((i) => <li key={i}>{i}</li>)}</ul></dd>
          </div>
        ))}
      </dl>

      <h3>Formação</h3>
      <ul className="formacao">
        {formacao.map((f) => (
          <li key={f.curso}><strong>{f.curso}</strong>, {f.instituicao} ({f.inicio} a {f.conclusao.slice(0, 4)})</li>
        ))}
      </ul>
    </div>
  )
}
