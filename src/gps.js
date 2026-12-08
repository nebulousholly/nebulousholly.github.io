import { useEffect, useState } from 'react'

// GPS do BRT compartilhado entre o app LiveBus e o widget da estação.
// Uma única consulta a cada 15 s, não importa quantos componentes estão ouvindo.
// Se a ponte ao vivo não responder, usa o retrato de hora em hora do site.

const GPS_URL = import.meta.env.VITE_GPS_URL || './api/gps'
export const INTERVALO = 15000
const MAX_ATRASO = 10 * 60 * 1000

let estado = { veiculos: [], aoVivo: null, hora: null }
const ouvintes = new Set()
let timer = 0
let ativo = false

const publicar = (novo) => { estado = novo; ouvintes.forEach((f) => f(estado)) }

async function buscar() {
  try {
    const r = await fetch(GPS_URL, { cache: 'no-store' })
    if (!r.ok) throw new Error(r.status)
    const d = await r.json()
    const agora = Date.now()
    const veiculos = (d.veiculos || d)
      .filter((v) => agora - Number(v.dataHora) < MAX_ATRASO && v.latitude < -22.7 && v.latitude > -23.1 && v.longitude < -43.1 && v.longitude > -43.8)
      .map((v) => ({ id: v.codigo, linha: String(v.linha), lat: +v.latitude, lon: +v.longitude, vel: +v.velocidade || 0, dir: +v.direcao || 0, quando: +v.dataHora }))
    publicar({ veiculos, aoVivo: true, hora: new Date() })
  } catch {
    try {
      const d = await (await fetch('./data/brt.json')).json()
      const veiculos = d.pontos.map(([lat, lon, vel, linha], i) => ({ id: `s${i}`, linha, lat, lon, vel, dir: null, quando: null }))
      publicar({ veiculos, aoVivo: false, hora: new Date(d.atualizado_em) })
    } catch {
      publicar({ ...estado, aoVivo: false })
    }
    // A fonte às vezes oscila: tenta o ao vivo de novo daqui a 1 minuto.
    if (ouvintes.size) timer = setTimeout(buscar, 60000)
    else ativo = false
    return
  }
  if (ouvintes.size) timer = setTimeout(buscar, INTERVALO)
  else ativo = false
}

export function useGps() {
  const [valor, setValor] = useState(estado)
  useEffect(() => {
    ouvintes.add(setValor)
    if (!ativo) { ativo = true; buscar() }
    return () => {
      ouvintes.delete(setValor)
      if (!ouvintes.size) { clearTimeout(timer); ativo = false }
    }
  }, [])
  return valor
}

let linhasCache = null
export function useLinhas() {
  const [linhas, setLinhas] = useState(linhasCache)
  useEffect(() => {
    if (linhasCache) return
    fetch('./data/brt_linhas.json').then((r) => r.json()).then((d) => { linhasCache = d; setLinhas(d) }).catch(() => setLinhas([]))
  }, [])
  return linhas
}

// ---------- Previsão de chegada numa estação ----------
// Coordenadas planas em metros (precisão de sobra na escala da cidade).
const plano = ([lat, lon]) => [lon * 111320 * Math.cos((lat * Math.PI) / 180), lat * 110540]

// Prepara um traçado: pontos em metros e a distância acumulada até cada um.
export function prepararTracado(tracado) {
  const pts = tracado.map(plano)
  const acum = [0]
  for (let i = 1; i < pts.length; i++) acum.push(acum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  return { pts, acum }
}

// Projeta um ponto no traçado: distância percorrida, afastamento e rumo do trecho (graus, 0 = norte).
export function projetar(prep, lat, lon) {
  const [x, y] = plano([lat, lon])
  let melhor = { dist: Infinity }
  for (let i = 1; i < prep.pts.length; i++) {
    const [ax, ay] = prep.pts[i - 1], [bx, by] = prep.pts[i]
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2))
    const px = ax + t * dx, py = ay + t * dy
    const d = Math.hypot(x - px, y - py)
    if (d < melhor.dist) melhor = { dist: d, ao_longo: prep.acum[i - 1] + t * Math.sqrt(l2), rumo: (Math.atan2(dx, dy) * 180) / Math.PI }
  }
  return melhor
}

const PARADA_S = 30 // tempo médio parado em cada estação
const VEL_PADRAO = 28 // km/h, quando o ônibus está parado ou sem velocidade

// Ônibus que ainda vão passar pela estação neste sentido, do mais próximo ao mais distante.
export function previsoes(sentido, nomeEstacao, veiculos, linha) {
  const prep = prepararTracado(sentido.tracado)
  const iEst = sentido.paradas.findIndex((p) => p.nome === nomeEstacao)
  if (iEst < 0) return []
  const est = sentido.paradas[iEst]
  const alvo = projetar(prep, est.lat, est.lon).ao_longo
  const paradasAntes = sentido.paradas.slice(0, iEst).map((p) => projetar(prep, p.lat, p.lon).ao_longo)
  const emMov = veiculos.filter((v) => v.linha === linha && v.vel > 3)
  const velLinha = emMov.length ? emMov.reduce((a, v) => a + v.vel, 0) / emMov.length : VEL_PADRAO
  const lista = []
  for (const v of veiculos) {
    if (v.linha !== linha || v.dir == null) continue
    const p = projetar(prep, v.lat, v.lon)
    if (p.dist > 150) continue // longe do traçado
    let dif = Math.abs(((v.dir - p.rumo) % 360 + 540) % 360 - 180)
    if (v.vel > 3 && dif > 70) continue // andando no outro sentido
    if (v.vel <= 3 && dif > 70) continue
    const falta = alvo - p.ao_longo
    if (falta < -60) continue // já passou
    const restantes = paradasAntes.filter((a) => a > p.ao_longo + 50).length
    const vel = Math.max(15, Math.min(55, velLinha))
    const seg = Math.max(0, falta) / (vel / 3.6) + restantes * PARADA_S
    lista.push({ id: v.id, minutos: Math.round(seg / 60), paradas: restantes, metros: Math.max(0, falta) })
  }
  return lista.sort((a, b) => a.metros - b.metros)
}

// Pedido de abrir o LiveBus já numa linha (usado pelo widget da estação).
let linhaPedida = null
export const pedirLinha = (l) => { linhaPedida = l }
export const consumirLinhaPedida = () => { const l = linhaPedida; linhaPedida = null; return l }
