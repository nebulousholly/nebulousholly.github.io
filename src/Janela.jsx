import { useRef } from 'react'

// Janela arrastável. A posição fica no estado do Desktop; aqui só tratamos o arraste.
export default function Janela({ app, estado, ativa, onFoco, onFechar, onMinimizar, onMover, onMaximizar, abrir }) {
  const arraste = useRef(null)

  const inicio = (e) => {
    if (e.button !== 0 || estado.max || e.target.closest('button')) return
    onFoco()
    arraste.current = { px: e.clientX, py: e.clientY, x: estado.x, y: estado.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const mover = (e) => {
    const a = arraste.current
    if (!a) return
    const x = Math.min(window.innerWidth - 120, Math.max(-app.w + 120, a.x + e.clientX - a.px))
    const y = Math.min(window.innerHeight - 80, Math.max(30, a.y + e.clientY - a.py))
    onMover(x, y)
  }
  const fim = () => { arraste.current = null }

  const estilo = estado.max
    ? { zIndex: estado.z }
    : { left: estado.x, top: estado.y, width: Math.min(app.w, window.innerWidth - 24), height: Math.min(app.h, window.innerHeight - 130), zIndex: estado.z }

  return (
    <section
      className={`janela${ativa ? ' is-ativa' : ''}${estado.max ? ' is-max' : ''}`}
      style={estilo}
      onPointerDown={onFoco}
      role="dialog"
      aria-label={app.titulo}
    >
      <header className="janela__barra" onPointerDown={inicio} onPointerMove={mover} onPointerUp={fim} onPointerCancel={fim} onDoubleClick={onMaximizar}>
        <div className="janela__botoes">
          <button className="jb jb--fechar" onClick={onFechar} aria-label={`Fechar ${app.titulo}`} />
          <button className="jb jb--min" onClick={onMinimizar} aria-label={`Minimizar ${app.titulo}`} />
          <button className="jb jb--max" onClick={onMaximizar} aria-label={estado.max ? 'Restaurar tamanho' : 'Maximizar'} />
        </div>
        <h2 className="janela__titulo">{app.titulo}</h2>
      </header>
      <div className="janela__conteudo">
        <app.Comp abrir={abrir} />
      </div>
    </section>
  )
}
