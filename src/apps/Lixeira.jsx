import { useState } from 'react'

// Piada de analista de dados. Nada aqui é real.
const ITENS = [
  { nome: 'relatorio_final_v7_AGORA_VAI.xlsx', tipo: 'xlsx', nota: 'Substituído pelo relatório_final_v8. Que também não era o final.' },
  { nome: 'query_sem_WHERE.sql', tipo: 'sql', nota: 'DELETE FROM vendas; — a lição mais cara que um analista aprende. Hoje sempre testo com SELECT antes.' },
  { nome: 'dashboard_com_14_graficos_de_pizza.pbix', tipo: 'pbix', nota: 'Pizza com 14 fatias não é gráfico, é cardápio. Virou um gráfico de barras.' },
  { nome: 'senha_do_banco.txt', tipo: 'txt', nota: 'Senha não fica em arquivo de texto. Por isso está na lixeira (e vazio).' },
  { nome: 'planilha (1) (2) (3).xlsx', tipo: 'xlsx', nota: 'Três cópias, nenhuma atualizada. Hoje os dados ficam num banco só.' },
  { nome: 'macro_que_ninguem_entende.bas', tipo: 'bas', nota: 'Reescrita em Python, com comentários.' },
]
const COR = { xlsx: '#1F9D55', sql: '#2F6FB5', pbix: '#E0A21B', txt: '#8E8E93', bas: '#7B55D6' }

export default function Lixeira() {
  const [sel, setSel] = useState(null)
  const [aviso, setAviso] = useState('')
  const item = ITENS.find((i) => i.nome === sel)

  return (
    <div className="lixeira">
      <div className="lixeira__barra">
        <span className="cab__sub">{ITENS.length} itens. Arquivos de brincadeira, lições de verdade.</span>
        <button className="botao-claro" onClick={() => setAviso('A lixeira não pode ser esvaziada: cada erro aqui virou uma boa prática.')}>Esvaziar lixeira</button>
      </div>
      <p className="nota" role="status">{aviso}</p>
      <ul className="lixeira__itens">
        {ITENS.map((i) => (
          <li key={i.nome}>
            <button className={sel === i.nome ? 'is-sel' : ''} onClick={() => setSel(i.nome)}>
              <span className="arquivo" style={{ '--c': COR[i.tipo] }}><span>.{i.tipo}</span></span>
              <span className="lixeira__nome">{i.nome}</span>
            </button>
          </li>
        ))}
      </ul>
      {item && <p className="lixeira__nota"><strong>{item.nome}</strong><br />{item.nota}</p>}
    </div>
  )
}
