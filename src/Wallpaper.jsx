import { useEffect, useRef } from 'react'

// Papel de parede: curvas de nível (como num mapa topográfico do Rio) geradas por
// ruído de Perlin e desenhadas com marching squares. Se o usuário prefere menos
// movimento, o desenho fica parado.

function criarRuido(seed = 7) {
  const p = new Uint8Array(512)
  const base = [...Array(256).keys()]
  let s = seed
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647
    const j = s % (i + 1)
    ;[base[i], base[j]] = [base[j], base[i]]
  }
  for (let i = 0; i < 512; i++) p[i] = base[i & 255]
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10)
  const grad = (h, x, y) => ((h & 1) ? -x : x) + ((h & 2) ? -y : y)
  return (x, y) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255
    x -= Math.floor(x); y -= Math.floor(y)
    const u = fade(x), v = fade(y)
    const a = p[X] + Y, b = p[X + 1] + Y
    const l1 = grad(p[a], x, y) + u * (grad(p[b], x - 1, y) - grad(p[a], x, y))
    const l2 = grad(p[a + 1], x, y - 1) + u * (grad(p[b + 1], x - 1, y - 1) - grad(p[a + 1], x, y - 1))
    return l1 + v * (l2 - l1)
  }
}

export default function Wallpaper({ dim = false }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const ruido = criarRuido()
    const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, ultimo = 0
    const passo = 12

    const campo = (x, y, t) => {
      const nx = x / 520, ny = y / 520
      return ruido(nx + t * 0.04, ny) * 0.75 + ruido(nx * 2.3 - t * 0.03, ny * 2.3 + 9) * 0.3
    }

    const redimensionar = () => {
      w = canvas.width = Math.ceil(window.innerWidth)
      h = canvas.height = Math.ceil(window.innerHeight)
    }

    const desenhar = (t) => {
      const fundo = ctx.createLinearGradient(0, 0, w * 0.4, h)
      fundo.addColorStop(0, '#12304A')
      fundo.addColorStop(1, '#0B1C29')
      ctx.fillStyle = fundo
      ctx.fillRect(0, 0, w, h)

      const cols = Math.ceil(w / passo) + 1, rows = Math.ceil(h / passo) + 1
      const g = new Float32Array(cols * rows)
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) g[j * cols + i] = campo(i * passo, j * passo, t)

      for (let k = -9; k <= 9; k++) {
        const nivel = k * 0.07
        const destaque = k === 3
        ctx.beginPath()
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = g[j * cols + i], b = g[j * cols + i + 1]
            const c = g[(j + 1) * cols + i + 1], d = g[(j + 1) * cols + i]
            const idx = (a > nivel ? 8 : 0) | (b > nivel ? 4 : 0) | (c > nivel ? 2 : 0) | (d > nivel ? 1 : 0)
            if (idx === 0 || idx === 15) continue
            const x = i * passo, y = j * passo
            const lerp = (v1, v2) => (nivel - v1) / (v2 - v1)
            const top = [x + passo * lerp(a, b), y]
            const right = [x + passo, y + passo * lerp(b, c)]
            const bottom = [x + passo * lerp(d, c), y + passo]
            const left = [x, y + passo * lerp(a, d)]
            const seg = (p1, p2) => { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]) }
            switch (idx) {
              case 1: case 14: seg(left, bottom); break
              case 2: case 13: seg(bottom, right); break
              case 3: case 12: seg(left, right); break
              case 4: case 11: seg(top, right); break
              case 6: case 9: seg(top, bottom); break
              case 7: case 8: seg(left, top); break
              case 5: seg(left, top); seg(bottom, right); break
              case 10: seg(top, right); seg(left, bottom); break
            }
          }
        }
        ctx.strokeStyle = destaque ? 'rgba(242,165,65,0.55)' : `rgba(79,195,181,${0.10 + (k % 3 === 0 ? 0.12 : 0)})`
        ctx.lineWidth = destaque ? 1.4 : 1
        ctx.stroke()
      }
    }

    const loop = (agora) => {
      if (agora - ultimo > 66) { desenhar(agora / 1000); ultimo = agora }
      raf = requestAnimationFrame(loop)
    }

    redimensionar()
    desenhar(0)
    const onResize = () => { redimensionar(); desenhar(ultimo / 1000) }
    window.addEventListener('resize', onResize)
    if (!parado) raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={ref} className={`wallpaper${dim ? ' wallpaper--dim' : ''}`} aria-hidden="true" />
}
