import { perfil, sobre, competencias, formacao, projetos, experiencias } from '../data'
import Avatar from '../Avatar'

export default function Sobre({ abrir }) {
  const numeros = [
    [projetos.length, 'Projetos'],
    [new Set(experiencias.map((e) => e.empresa)).size, 'Empresas'],
    ['2026', 'Formado em Eng. de Software'],
  ]
  return (
    <div className="sobre">
      <header className="sobre__topo">
        <Avatar tamanho={52} />
        <div>
          <h2>{perfil.nome}</h2>
          <p className="cab__sub">{perfil.titulo}, {perfil.cidade}</p>
        </div>
      </header>

      {sobre.map((p, i) => <p key={i}>{p}</p>)}

      <dl className="sobre__numeros">
        {numeros.map(([n, r]) => <div key={r}><dt>{r}</dt><dd>{n}</dd></div>)}
      </dl>

      <h3>Competências</h3>
      <dl className="competencias">
        {competencias.map((c) => (
          <div key={c.area}>
            <dt>{c.area}</dt>
            <dd>{c.itens.join(', ')}</dd>
          </div>
        ))}
      </dl>

      <h3>Formação</h3>
      <ul className="formacao">
        {formacao.map((f) => (
          <li key={f.curso}><strong>{f.curso}</strong>, {f.instituicao}, {f.inicio} a {f.conclusao.slice(0, 4)}</li>
        ))}
      </ul>

      {abrir && (
        <p className="sobre__acoes">
          <button className="botao-escuro" onClick={() => abrir('projetos')}>Ver projetos</button>
          <button className="botao-claro" onClick={() => abrir('contato')}>Entrar em contato</button>
        </p>
      )}
    </div>
  )
}
