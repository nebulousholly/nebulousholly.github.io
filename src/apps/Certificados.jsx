import { certificados, formacao } from '../data'

export default function Certificados() {
  const emAndamento = formacao.filter((f) => !f.nota && Number(f.conclusao.slice(0, 4)) > new Date().getFullYear())
  const graduacoes = formacao.filter((f) => f.nota)
  return (
    <div>
      <h2>Certificados</h2>
      <p className="cab__sub">{certificados.length + graduacoes.length} concluídos</p>
      <ul className="certs">
        {certificados.map((c) => (
          <li key={c.nome} className="cert">
            <span className="cert__selo" aria-hidden="true">
              <svg viewBox="0 0 40 40"><circle cx="20" cy="17" r="11" fill="var(--acento)" /><path d="M13 26l-3 11 6-3 4 5 2-12M27 26l3 11-6-3-4 5" fill="var(--acento)" opacity=".7" /><path d="M15 17l3.5 3.5L25 14" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <div>
              <strong>{c.nome}</strong>
              <p className="cab__sub">{c.emissor}, {c.ano}</p>
            </div>
            {c.link && <a className="botao-claro" href={c.link} target="_blank" rel="noreferrer">Ver credencial</a>}
          </li>
        ))}
        {graduacoes.map((f) => (
          <li key={f.curso} className="cert">
            <span className="cert__selo" aria-hidden="true">
              <svg viewBox="0 0 40 40"><path d="M20 8 3 16l17 8 17-8z" fill="var(--acento)" /><path d="M10 20v7c0 2.5 4.5 5 10 5s10-2.5 10-5v-7l-10 4.7z" fill="var(--acento)" opacity=".7" /><path d="M35 16v9" stroke="var(--acento)" strokeWidth="2" strokeLinecap="round" /></svg>
            </span>
            <div>
              <strong>{f.curso}</strong>
              <p className="cab__sub">{f.instituicao}, {f.conclusao.slice(0, 4)}. {f.nota}.</p>
            </div>
          </li>
        ))}
        {emAndamento.map((f) => (
          <li key={f.curso} className="cert cert--andamento">
            <span className="cert__selo" aria-hidden="true">
              <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="none" stroke="#C7C6C1" strokeWidth="3" /><path d="M20 7a13 13 0 0 1 12.4 9" fill="none" stroke="var(--acento)" strokeWidth="3" strokeLinecap="round" /></svg>
            </span>
            <div>
              <strong>{f.curso}</strong>
              <p className="cab__sub">{f.instituicao}, em andamento, conclusão em {f.conclusao.slice(0, 4)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
