import { useCallback, useEffect, useState } from 'react'
import Wallpaper from './Wallpaper'
import LockScreen from './LockScreen'
import Desktop from './Desktop'
import Mobile from './Mobile'
import { temaPorId } from './temas'
import { Sistema } from './contexto'

const consulta = '(max-width: 760px)'

function lerTema() {
  try { return temaPorId[localStorage.getItem('tema')] ? localStorage.getItem('tema') : 'ambar' } catch { return 'ambar' }
}

export default function App() {
  const [celular, setCelular] = useState(() => window.matchMedia(consulta).matches)
  // ?entrar pula a tela inicial (útil para links diretos)
  const [fase, setFase] = useState(() => (new URLSearchParams(location.search).has('entrar') ? 'desktop' : 'lock'))
  const [temaId, setTemaId] = useState(lerTema)
  const [comJanela, setComJanela] = useState(false)
  const [fundo, setFundoEstado] = useState(() => { try { return localStorage.getItem('fundo') } catch { return null } })
  const setFundo = useCallback((f) => { setFundoEstado(f); try { f ? localStorage.setItem('fundo', f) : localStorage.removeItem('fundo') } catch { /* modo privado */ } }, [])
  const tema = temaPorId[temaId]

  useEffect(() => {
    document.documentElement.style.setProperty('--acento', tema.acento)
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', `rgb(${tema.fundo.join(',')})`)
    try { localStorage.setItem('tema', temaId) } catch { /* modo privado */ }
  }, [tema, temaId])

  useEffect(() => {
    const mq = window.matchMedia(consulta)
    const on = () => setCelular(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const entrar = useCallback(() => {
    setFase((f) => {
      if (f !== 'lock') return f
      const rapido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setTimeout(() => setFase('desktop'), rapido ? 0 : 480)
      return 'saindo'
    })
  }, [])

  const bloquear = useCallback(() => { setComJanela(false); setFase('lock') }, [])

  const sistema = { tema, setTema: setTemaId, fundo, setFundo, abrir: () => {} }

  if (celular) return (<Sistema.Provider value={sistema}><Wallpaper tema={tema} foto={fundo} /><Mobile /></Sistema.Provider>)

  return (
    <Sistema.Provider value={sistema}>
      <Wallpaper tema={tema} foto={fundo} desfocado={fase === 'desktop' && comJanela} />
      {fase !== 'desktop' && <LockScreen onEntrar={entrar} saindo={fase === 'saindo'} />}
      {fase !== 'lock' && <Desktop tema={tema} setTema={setTemaId} onBloquear={bloquear} onJanelas={setComJanela} />}
    </Sistema.Provider>
  )
}
