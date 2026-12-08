import { posts, perfil } from '../data'
import { IconeSeta } from '../Icons'

export default function Posts() {
  return (
    <div>
      <h2>Posts</h2>
      <p className="cab__sub">O que escrevo no LinkedIn</p>
      <ul className="posts">
        {posts.map((p) => (
          <li key={p.titulo}>
            <a href={p.link} target="_blank" rel="noreferrer">
              <strong>{p.titulo}</strong>
              <span>{p.resumo}</span>
              <span className="posts__ir">Ler no LinkedIn <IconeSeta /></span>
            </a>
          </li>
        ))}
      </ul>
      <a className="botao-escuro" href={`${perfil.linkedin}/recent-activity/all/`} target="_blank" rel="noreferrer">Ver todas as publicações <IconeSeta /></a>
    </div>
  )
}
