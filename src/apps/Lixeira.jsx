import { useState } from 'react'

// Lixeira no estilo Finder: lista com colunas, ícone por tipo e "Esvaziar" que funciona.
const ITENS = [
  { nome: 'relatorio_vendas_v3.xlsx', tipo: 'Planilha do Excel', ext: 'xlsx', tam: '84 KB', data: '02/12/2026' },
  { nome: 'dashboard_antigo.pbix', tipo: 'Relatório do Power BI', ext: 'pbix', tam: '2,1 MB', data: '28/11/2026' },
  { nome: 'consulta_teste.sql', tipo: 'Script SQL', ext: 'sql', tam: '3 KB', data: '25/11/2026' },
  { nome: 'limpeza_dados_rascunho.py', tipo: 'Script Python', ext: 'py', tam: '6 KB', data: '19/11/2026' },
  { nome: 'base_estoque (copia).csv', tipo: 'Valores separados por vírgula', ext: 'csv', tam: '412 KB', data: '11/11/2026' },
  { nome: 'Captura de Tela 2026-10-30.png', tipo: 'Imagem PNG', ext: 'png', tam: '1,4 MB', data: '30/10/2026' },
]
const COR = { xlsx: '#1D7A46', pbix: '#C9A100', sql: '#336791', py: '#3776AB', csv: '#5F6B73', png: '#8A5CC7' }

function Doc({ ext }) {
  return (
    <svg className="lx__doc" viewBox="0 0 20 24" aria-hidden="true">
      <path d="M2.5 1.5h10l5 5v15a1 1 0 0 1-1 1h-14a1 1 0 0 1-1-1v-19a1 1 0 0 1 1-1z" fill="#fff" stroke="#C9C9C4" />
      <path d="M12.5 1.5v4a1 1 0 0 0 1 1h4" fill="#F1F1EE" stroke="#C9C9C4" />
      <rect x="3.5" y="14" width="13" height="5.5" rx="1" fill={COR[ext]} />
    </svg>
  )
}

export default function Lixeira() {
  const [itens, setItens] = useState(ITENS)
  const [sel, setSel] = useState(null)

  return (
    <div className="lx">
      <div className="lx__barra">
        <span>{itens.length ? `${itens.length} itens` : 'Nenhum item'}</span>
        <button className="botao-claro" disabled={!itens.length} onClick={() => { setItens([]); setSel(null) }}>Esvaziar</button>
      </div>
      {itens.length ? (
        <table className="lx__tabela">
          <thead>
            <tr><th>Nome</th><th>Data de exclusão</th><th>Tamanho</th><th>Tipo</th></tr>
          </thead>
          <tbody>
            {itens.map((i) => (
              <tr key={i.nome} className={sel === i.nome ? 'is-sel' : ''} onClick={() => setSel(i.nome)}>
                <td><span className="lx__nome"><Doc ext={i.ext} />{i.nome}</span></td>
                <td>{i.data}</td>
                <td>{i.tam}</td>
                <td>{i.tipo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="lx__vazia">A Lixeira está vazia.</p>
      )}
    </div>
  )
}
