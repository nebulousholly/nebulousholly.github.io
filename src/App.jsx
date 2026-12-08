import { useCallback, useEffect, useState } from 'react'
import Wallpaper from './Wallpaper'
import LockScreen from './LockScreen'
import Desktop from './Desktop'
import Mobile from './Mobile'

const consulta = '(max-width: 760px)'

export default function App() {
  const [celular, setCelular] = useState(() => window.matchMedia(consulta).matches)
  // ?entrar pula a tela inicial (útil para links diretos)
  const [fase, setFase] = useState(() => (new URLSearchParams(location.search).has('entrar') ? 'desktop' : 'lock'))

  useEffect(() => {
    const mq = window.matchMedia(consulta)
    const on = () => setCelular(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const entrar = useCallback(() => {
    if (fase !== 'lock') return
    const rapido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setFase('saindo')
    setTimeout(() => setFase('desktop'), rapido ? 0 : 520)
  }, [fase])

  if (celular) return (<><Wallpaper dim /><Mobile /></>)

  return (
    <>
      <Wallpaper dim={fase === 'desktop'} />
      {fase !== 'desktop' && <LockScreen onEntrar={entrar} saindo={fase === 'saindo'} />}
      {fase !== 'lock' && <Desktop />}
    </>
  )
}
