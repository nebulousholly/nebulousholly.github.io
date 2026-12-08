import { useEffect, useRef } from 'react'

// Papel de parede fluido: ruído de Perlin com "domain warping" (o ruído deforma
// o próprio ruído duas vezes), faixas claras onde o campo cruza certos níveis e
// granulado por cima. Desenhado em baixa resolução e ampliado pelo navegador.

function criarRuido(seed = 11) {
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
    const fx = Math.floor(x), fy = Math.floor(y)
    const X = fx & 255, Y = fy & 255
    x -= fx; y -= fy
    const u = fade(x), v = fade(y)
    const a = p[X] + Y, b = p[X + 1] + Y
    const l1 = grad(p[a], x, y) + u * (grad(p[b], x - 1, y) - grad(p[a], x, y))
    const l2 = grad(p[a + 1], x, y - 1) + u * (grad(p[b + 1], x - 1, y - 1) - grad(p[a + 1], x, y - 1))
    return l1 + v * (l2 - l1)
  }
}

const ruido = criarRuido()
const fbm = (x, y) => ruido(x, y) * 0.78 + ruido(x * 1.97 + 5.2, y * 1.97 + 1.3) * 0.22

function pintar(canvas, tema) {
  const ESCALA = 3
  const w = Math.max(2, Math.ceil(window.innerWidth / ESCALA))
  const h = Math.max(2, Math.ceil(window.innerHeight / ESCALA))
  canvas.width = w; canvas.height = h
  const ctx = canvas.getContext('2d')
  const img = ctx.createImageData(w, h)
  const { fundo, meio, luz } = tema
  const k = 1 / 1250 // tamanho das ondas (maior = ondas menores)
  let s = 12345
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)

  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = i * ESCALA * k, y = j * ESCALA * k
      const qx = fbm(x, y), qy = fbm(x + 5.2, y + 1.3)
      const f = fbm(x + 2.2 * qx + 1.7, y + 2.2 * qy + 9.2)
      // mistura fundo -> meio conforme o campo; luz nas faixas finas
      const m = Math.min(1, Math.max(0, 0.35 + f * 1.4 + (i / w) * 0.45 - (j / h) * 0.1))
      // uma faixa larga e luminosa com borda macia, e um contorno fino ao lado
      const d = f - 0.12
      const faixa = Math.exp(-((d / 0.055) ** 2)) * 0.92 + Math.exp(-(((d + 0.1) / 0.012) ** 2)) * 0.35
      const grao = (rnd() - 0.5) * 26 * (0.4 + faixa)
      const o = (j * w + i) * 4
      for (let c = 0; c < 3; c++) {
        const base = fundo[c] + (meio[c] - fundo[c]) * m
        img.data[o + c] = base + (luz[c] - base) * Math.min(1, faixa) + grao
      }
      img.data[o + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
}

export default function Wallpaper({ tema, foto = null, desfocado = false }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    pintar(canvas, tema)
    let t = 0
    const onResize = () => { clearTimeout(t); t = setTimeout(() => pintar(canvas, tema), 200) }
    window.addEventListener('resize', onResize)
    return () => { clearTimeout(t); window.removeEventListener('resize', onResize) }
  }, [tema])

  return (
    <div className={`wallpaper${desfocado ? ' is-desfocado' : ''}`} aria-hidden="true">
      <canvas ref={ref} />
      {foto && <img className="wallpaper__foto" src={foto} alt="" />}
      <div className="wallpaper__grao" />
    </div>
  )
}
