import { useEffect, useState } from 'react'
import { APPS, appPorId } from './apps'
import { icones } from './Icons'
import { EstacaoWidget } from './Widgets'
import { perfil } from './data'
import Avatar from './Avatar'
import useRelogio from './useRelogio'
import { Sistema, useSistema } from './contexto'

// No celular: tela inicial com grade de apps; cada app abre em tela cheia.
export default function Mobile() {
  const agora = useRelogio()
  const [aberto, setAberto] = useState(null)
  const app = aberto && appPorId[aberto]
  const sistema = useSistema()

  useEffect(() => {
    if (!aberto) return
    const voltar = () => setAberto(null)
    window.history.pushState({ app: aberto }, '')
    window.addEventListener('popstate', voltar)
    return () => window.removeEventListener('popstate', voltar)
  }, [aberto])

  return (
    <div className="mobile">
      <header className="mobile__status">
        <time>{agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</time>
        <span>{perfil.cidade}</span>
      </header>

      <section className="mobile__topo">
        <Avatar tamanho={56} />
        <div>
          <h1>{perfil.nome}</h1>
          <p>{perfil.titulo}. {perfil.frase}</p>
        </div>
      </section>

      <EstacaoWidget onAbrir={() => setAberto('livebus')} />

      <ul className="mobile__grade" aria-label="Aplicativos">
        {APPS.map((a) => (
          <li key={a.id}>
            <button className="icone" onClick={() => setAberto(a.id)}>
              {icones[a.id]}
              <span>{a.nome}</span>
            </button>
          </li>
        ))}
      </ul>

      {app && (
        <section className="mobile__app" role="dialog" aria-label={app.titulo}>
          <header>
            <button className="mobile__voltar" onClick={() => window.history.back()}>Voltar</button>
            <h2>{app.titulo}</h2>
          </header>
          <div className="mobile__conteudo"><Sistema.Provider value={{ ...sistema, abrir: setAberto }}><app.Comp abrir={setAberto} /></Sistema.Provider></div>
        </section>
      )}
    </div>
  )
}
