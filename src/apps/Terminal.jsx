import { useEffect, useRef, useState } from 'react'
import initSqlJs from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
import { competencias, experiencias, formacao, projetos, perfil } from '../data'

// Um SQLite de verdade (sql.js, compilado para WebAssembly) com tabelas montadas
// a partir de data.js. O banco vive só na memória: pode rodar qualquer comando,
// ao recarregar a página ele volta ao original.

const EXEMPLOS = [
  'SELECT nome, categoria, ano FROM projetos;',
  "SELECT cargo, empresa, meses FROM experiencia ORDER BY inicio DESC;",
  "SELECT area, COUNT(*) AS qtd FROM competencias GROUP BY area ORDER BY qtd DESC;",
  "SELECT p.nome FROM projetos p JOIN projeto_stack s ON s.projeto_id = p.id WHERE s.tecnologia = 'Python';",
]

const AJUDA = `Comandos:
  ajuda      mostra esta mensagem
  tabelas    lista as tabelas e colunas
  limpar     limpa a tela
  contato    meus links
Qualquer outra coisa é executada como SQL (SQLite). Termine com ;
Setas ↑ e ↓ navegam pelo histórico.`

function mesesEntre(inicio, fim) {
  const [a1, m1] = inicio.split('-').map(Number)
  const d = new Date()
  const [a2, m2] = fim ? fim.split('-').map(Number) : [d.getFullYear(), d.getMonth() + 1]
  return (a2 - a1) * 12 + (m2 - m1) + (fim ? 0 : 1)
}

function montarBanco(SQL) {
  const db = new SQL.Database()
  db.run(`
    CREATE TABLE projetos (id TEXT PRIMARY KEY, nome TEXT, categoria TEXT, ano INTEGER, resumo TEXT, link TEXT);
    CREATE TABLE projeto_stack (projeto_id TEXT REFERENCES projetos(id), tecnologia TEXT);
    CREATE TABLE experiencia (cargo TEXT, empresa TEXT, tipo TEXT, inicio TEXT, fim TEXT, meses INTEGER);
    CREATE TABLE competencias (nome TEXT, area TEXT);
    CREATE TABLE formacao (curso TEXT, instituicao TEXT, inicio TEXT, conclusao TEXT);
  `)
  for (const p of projetos) {
    db.run('INSERT INTO projetos VALUES (?,?,?,?,?,?)', [p.id, p.nome, p.categoria, p.ano, p.resumo, p.link])
    for (const t of p.stack) db.run('INSERT INTO projeto_stack VALUES (?,?)', [p.id, t])
  }
  for (const e of experiencias) {
    db.run('INSERT INTO experiencia VALUES (?,?,?,?,?,?)', [e.cargo, e.empresa, e.tipo, e.inicio, e.fim, mesesEntre(e.inicio, e.fim)])
  }
  for (const c of competencias) for (const n of c.itens) db.run('INSERT INTO competencias VALUES (?,?)', [n, c.area])
  for (const f of formacao) db.run('INSERT INTO formacao VALUES (?,?,?,?)', [f.curso, f.instituicao, f.inicio, f.conclusao])
  return db
}

function Resultado({ r }) {
  if (r.tipo === 'texto') return <pre className={`term__texto${r.erro ? ' is-erro' : ''}`}>{r.texto}</pre>
  if (r.tipo === 'tabela') {
    return (
      <div className="term__tabela-wrap">
        <table className="term__tabela">
          <thead><tr>{r.colunas.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {r.linhas.map((l, i) => (
              <tr key={i}>{l.map((v, j) => <td key={j}>{v === null ? <i>NULL</i> : String(v)}</td>)}</tr>
            ))}
          </tbody>
        </table>
        <p className="term__rodape">{r.linhas.length} {r.linhas.length === 1 ? 'linha' : 'linhas'} em {r.ms} ms</p>
      </div>
    )
  }
  return null
}

export default function Terminal() {
  const [db, setDb] = useState(null)
  const [saida, setSaida] = useState([
    { cmd: null, r: { tipo: 'texto', texto: 'Banco de dados do Alexsander (SQLite no navegador).\nDigite ajuda, ou clique num exemplo abaixo.' } },
  ])
  const [entrada, setEntrada] = useState('')
  const [hist, setHist] = useState([])
  const [pos, setPos] = useState(-1)
  const fim = useRef(null)
  const campo = useRef(null)

  useEffect(() => {
    let vivo = true
    initSqlJs({ locateFile: () => wasmUrl })
      .then((SQL) => vivo && setDb(montarBanco(SQL)))
      .catch((e) => vivo && setSaida((s) => [...s, { cmd: null, r: { tipo: 'texto', erro: true, texto: `Não consegui carregar o SQLite: ${e.message}` } }]))
    return () => { vivo = false }
  }, [])

  useEffect(() => { campo.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => { fim.current?.scrollIntoView({ block: 'end' }) }, [saida])

  const executar = (texto) => {
    const cmd = texto.trim()
    if (!cmd) return
    setHist((h) => [...h, cmd]); setPos(-1); setEntrada('')
    const low = cmd.toLowerCase().replace(/;$/, '')
    if (low === 'limpar' || low === 'clear') { setSaida([]); return }
    let r
    if (low === 'ajuda' || low === 'help') r = { tipo: 'texto', texto: AJUDA }
    else if (low === 'contato') r = { tipo: 'texto', texto: `LinkedIn  ${perfil.linkedin}\nGitHub    ${perfil.github}\nE-mail    ${perfil.email}` }
    else if (!db) r = { tipo: 'texto', erro: true, texto: 'O banco ainda está carregando. Tente de novo em um segundo.' }
    else if (low === 'tabelas' || low === '.tables') {
      const res = db.exec("SELECT m.name, group_concat(p.name, ', ') FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type='table' GROUP BY m.name")
      r = { tipo: 'tabela', colunas: ['tabela', 'colunas'], linhas: res[0]?.values ?? [], ms: 0 }
    } else {
      try {
        const t0 = performance.now()
        const res = db.exec(cmd)
        const ms = (performance.now() - t0).toFixed(1)
        if (res.length === 0) r = { tipo: 'texto', texto: `Comando executado. ${db.getRowsModified()} linha(s) alterada(s).` }
        else r = { tipo: 'tabela', colunas: res.at(-1).columns, linhas: res.at(-1).values, ms }
      } catch (e) {
        r = { tipo: 'texto', erro: true, texto: `Erro: ${e.message}\nDigite tabelas para ver as colunas disponíveis.` }
      }
    }
    setSaida((s) => [...s, { cmd, r }])
  }

  const onKey = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); executar(entrada) }
    else if (e.key === 'ArrowUp' && hist.length) {
      e.preventDefault()
      const p = pos === -1 ? hist.length - 1 : Math.max(0, pos - 1)
      setPos(p); setEntrada(hist[p])
    } else if (e.key === 'ArrowDown' && pos !== -1) {
      e.preventDefault()
      const p = pos + 1
      if (p >= hist.length) { setPos(-1); setEntrada('') } else { setPos(p); setEntrada(hist[p]) }
    }
  }

  return (
    <div className="term" onClick={() => campo.current?.focus()}>
      <div className="term__saida">
        {saida.map((s, i) => (
          <div key={i} className="term__bloco">
            {s.cmd && <div className="term__cmd"><span className="term__prompt">sql&gt;</span> {s.cmd}</div>}
            <Resultado r={s.r} />
          </div>
        ))}
        <div className="term__linha">
          <label className="term__prompt" htmlFor="term-in">sql&gt;</label>
          <input
            id="term-in"
            ref={campo}
            className="term__in"
            value={entrada}
            onChange={(e) => setEntrada(e.target.value)}
            onKeyDown={onKey}
            autoComplete="off"
            spellCheck="false"
            aria-label="Comando SQL"
          />
        </div>
        <div ref={fim} />
      </div>
      <div className="term__exemplos" aria-label="Consultas de exemplo">
        {EXEMPLOS.map((q) => (
          <button key={q} onClick={(e) => { e.stopPropagation(); executar(q) }}>{q}</button>
        ))}
      </div>
    </div>
  )
}
