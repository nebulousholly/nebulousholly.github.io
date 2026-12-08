import { useState } from 'react'
import { TEMAS } from '../temas'
import { perfil } from '../data'
import { useSistema } from '../contexto'
import { Logo } from '../Icons'

const SECOES = ['Aparência', 'Sobre este portfólio']

export default function Config() {
  const { tema, setTema, setFundo, abrir } = useSistema()
  const [secao, setSecao] = useState(SECOES[0])
  const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div className="config">
      <nav className="config__lado" aria-label="Seções">
        {SECOES.map((s) => <button key={s} aria-current={s === secao} className={s === secao ? 'is-sel' : ''} onClick={() => setSecao(s)}>{s}</button>)}
      </nav>
      <div className="config__painel">
        {secao === 'Aparência' && (
          <>
            <h2>Aparência</h2>
            <div className="config__grupo">
              <p className="config__rotulo">Cor de destaque</p>
              <div className="temas">
                {TEMAS.map((t) => (
                  <button key={t.id} className="temas__bola" style={{ '--c': t.acento }} role="radio" aria-checked={tema.id === t.id} aria-label={t.nome} title={t.nome} onClick={() => { setFundo(null); setTema(t.id) }} />
                ))}
              </div>
              <p className="cab__sub">Tema atual: {tema.nome}</p>
            </div>
            <div className="config__grupo">
              <p className="config__rotulo">Papel de parede</p>
              <button className="botao-claro" onClick={() => abrir('fundo')}>Escolher plano de fundo</button>
            </div>
            <div className="config__grupo">
              <p className="config__rotulo">Animações</p>
              <p className="cab__sub">{movimentoReduzido ? 'Reduzidas, seguindo a configuração do seu sistema.' : 'Ativas. Se o seu sistema pedir menos movimento, elas são reduzidas.'}</p>
            </div>
          </>
        )}
        {secao === 'Sobre este portfólio' && (
          <div className="config__sobre">
            <span className="config__logo"><Logo /></span>
            <h2>Portfólio de {perfil.nome.split(' ')[0]}</h2>
            <p className="cab__sub">Versão 2026.12</p>
            <dl className="destaque__dados">
              <div><dt>Feito com</dt><dd>React e Vite</dd></div>
              <div><dt>Banco</dt><dd>SQLite no navegador (sql.js)</dd></div>
              <div><dt>Dados</dt><dd>GPS do BRT via Python e GitHub Actions</dd></div>
              <div><dt>Gráficos</dt><dd>SVG e Canvas, sem biblioteca</dd></div>
              <div><dt>Navegador</dt><dd>{navigator.userAgent.includes('Firefox') ? 'Firefox' : navigator.userAgent.includes('Edg') ? 'Edge' : navigator.userAgent.includes('Chrome') ? 'Chrome' : 'Safari ou outro'}</dd></div>
            </dl>
            <a className="botao-escuro" href={perfil.github} target="_blank" rel="noreferrer">Ver o código</a>
          </div>
        )}
      </div>
    </div>
  )
}
