import { useMemo, useState } from 'react'

// Painel de e-commerce com dados 100% fictícios, gerados aqui mesmo com uma
// semente fixa. Serve para mostrar como eu monto KPIs, filtros e curva ABC.

const CANAIS = [
  { id: 'a', nome: 'Marketplace A', cor: '#4FC3B5' },
  { id: 'b', nome: 'Marketplace B', cor: '#F2A541' },
  { id: 'c', nome: 'Loja própria', cor: '#8FA9F7' },
]
const PRODUTOS = ['Garrafa térmica', 'Mochila urbana', 'Fone sem fio', 'Luminária LED', 'Kit de potes', 'Caneca 450 ml',
  'Organizador de gaveta', 'Tapete de yoga', 'Mouse sem fio', 'Suporte de notebook', 'Squeeze 1 L', 'Porta-cartões']

function gerar() {
  let s = 20261208
  const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647)
  const pesoProd = PRODUTOS.map((_, i) => 1 / (i + 1.4) ** 1.15)
  const preco = PRODUTOS.map(() => 30 + Math.round(rnd() * 170))
  const pedidos = []
  for (let d = 0; d < 60; d++) {
    const fds = [5, 6].includes((d + 2) % 7) ? 1.25 : 1
    CANAIS.forEach((c, ci) => {
      const n = Math.round((22 - ci * 6) * fds * (0.75 + rnd() * 0.5) * (1 + d / 160))
      for (let k = 0; k < n; k++) {
        let r = rnd() * pesoProd.reduce((a, b) => a + b), p = 0
        while (r > pesoProd[p]) { r -= pesoProd[p]; p++ }
        const qtd = rnd() < 0.85 ? 1 : 2
        pedidos.push({ dia: d, canal: c.id, produto: p, valor: preco[p] * qtd, custo: preco[p] * qtd * (0.48 + rnd() * 0.12) })
      }
    })
  }
  // gasto com anúncios por canal/dia (a loja própria não anuncia no marketplace)
  const ads = {}
  for (let d = 0; d < 60; d++) CANAIS.forEach((c, ci) => { ads[`${d}-${c.id}`] = ci === 2 ? 0 : 140 + rnd() * 120 - ci * 40 })
  return { pedidos, ads }
}

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const pct = (v) => `${(v * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`

export default function Dashboard() {
  const base = useMemo(gerar, [])
  const [periodo, setPeriodo] = useState(30)
  const [ativos, setAtivos] = useState(new Set(CANAIS.map((c) => c.id)))

  const d = useMemo(() => {
    const ini = 60 - periodo
    const ped = base.pedidos.filter((p) => p.dia >= ini && ativos.has(p.canal))
    const receita = ped.reduce((a, p) => a + p.valor, 0)
    const custo = ped.reduce((a, p) => a + p.custo, 0)
    let gastoAds = 0
    for (let dia = ini; dia < 60; dia++) for (const c of ativos) gastoAds += base.ads[`${dia}-${c}`]
    const receitaAds = ped.filter((p) => p.canal !== 'c').reduce((a, p) => a + p.valor, 0)
    const porDia = Array.from({ length: periodo }, (_, i) => CANAIS.map((c) =>
      ped.filter((p) => p.dia === ini + i && p.canal === c.id).reduce((a, p) => a + p.valor, 0)))
    const porCanal = CANAIS.map((c) => ped.filter((p) => p.canal === c.id).reduce((a, p) => a + p.valor, 0))
    const porProd = PRODUTOS.map((nome, i) => ({ nome, v: ped.filter((p) => p.produto === i).reduce((a, p) => a + p.valor, 0) }))
      .sort((a, b) => b.v - a.v)
    let acum = 0
    const abc = porProd.map((p) => { acum += p.v; const f = receita ? acum / receita : 0; return { ...p, acum: f, classe: f <= 0.8 ? 'A' : f <= 0.95 ? 'B' : 'C' } })
    return {
      receita, pedidos: ped.length, ticket: ped.length ? receita / ped.length : 0,
      acos: receitaAds ? gastoAds / receitaAds : 0, tacos: receita ? gastoAds / receita : 0,
      margem: receita ? (receita - custo - gastoAds) / receita : 0, porDia, porCanal, abc,
    }
  }, [base, periodo, ativos])

  const alternar = (id) => setAtivos((s) => {
    const n = new Set(s)
    if (n.has(id) && n.size > 1) n.delete(id); else n.add(id)
    return n
  })

  // gráfico de área empilhada da receita diária
  const W = 560, H = 150, max = Math.max(1, ...d.porDia.map((v) => v.reduce((a, b) => a + b, 0)))
  const x = (i) => (i / Math.max(1, periodo - 1)) * W
  const camadas = CANAIS.map((c, ci) => {
    if (!ativos.has(c.id)) return null
    const topo = d.porDia.map((v, i) => [x(i), H - (v.slice(0, ci + 1).reduce((a, b) => a + b, 0) / max) * (H - 8)])
    const baixo = d.porDia.map((v, i) => [x(i), H - (v.slice(0, ci).reduce((a, b) => a + b, 0) / max) * (H - 8)]).reverse()
    return { c, path: `M${[...topo, ...baixo].map((p) => p.map((n) => n.toFixed(1)).join(',')).join('L')}Z` }
  }).filter(Boolean)

  return (
    <div className="dash">
      <div className="dash__barra">
        <p className="nota">Dados fictícios, gerados no navegador.</p>
        <div className="seg" role="group" aria-label="Período">
          {[7, 30, 60].map((p) => (
            <button key={p} aria-pressed={periodo === p} onClick={() => setPeriodo(p)}>{p} dias</button>
          ))}
        </div>
      </div>

      <div className="dash__canais" role="group" aria-label="Canais">
        {CANAIS.map((c) => (
          <button key={c.id} aria-pressed={ativos.has(c.id)} onClick={() => alternar(c.id)} style={{ '--c': c.cor }}>
            <i aria-hidden="true" /> {c.nome}
          </button>
        ))}
      </div>

      <dl className="kpis">
        <div><dt>Receita</dt><dd>{brl(d.receita)}</dd></div>
        <div><dt>Pedidos</dt><dd>{d.pedidos.toLocaleString('pt-BR')}</dd></div>
        <div><dt>Ticket médio</dt><dd>{brl(d.ticket)}</dd></div>
        <div><dt title="Gasto com anúncios ÷ receita dos canais que anunciam">ACOS</dt><dd>{pct(d.acos)}</dd></div>
        <div><dt title="Gasto com anúncios ÷ receita total">TACOS</dt><dd>{pct(d.tacos)}</dd></div>
        <div><dt title="(Receita − custo − anúncios) ÷ receita">Margem</dt><dd>{pct(d.margem)}</dd></div>
      </dl>

      <figure className="dash__grafico">
        <figcaption>Receita por dia</figcaption>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Receita diária dos últimos ${periodo} dias`} preserveAspectRatio="none">
          {camadas.map(({ c, path }) => <path key={c.id} d={path} fill={c.cor} fillOpacity="0.78" />)}
        </svg>
      </figure>

      <div className="dash__duas">
        <figure className="dash__grafico">
          <figcaption>Receita por canal</figcaption>
          <ul className="barras">
            {CANAIS.map((c, i) => (
              <li key={c.id} className={ativos.has(c.id) ? '' : 'is-off'}>
                <span>{c.nome}</span>
                <span className="barras__trilho"><span style={{ width: `${(d.porCanal[i] / Math.max(1, ...d.porCanal)) * 100}%`, background: c.cor }} /></span>
                <span>{brl(d.porCanal[i])}</span>
              </li>
            ))}
          </ul>
        </figure>
        <figure className="dash__grafico">
          <figcaption>Curva ABC dos produtos</figcaption>
          <table className="abc">
            <thead><tr><th>Produto</th><th>Receita</th><th>Acum.</th><th>Classe</th></tr></thead>
            <tbody>
              {d.abc.slice(0, 6).map((p) => (
                <tr key={p.nome}><td>{p.nome}</td><td>{brl(p.v)}</td><td>{pct(p.acum)}</td><td><b className={`classe classe--${p.classe}`}>{p.classe}</b></td></tr>
              ))}
            </tbody>
          </table>
        </figure>
      </div>
    </div>
  )
}
