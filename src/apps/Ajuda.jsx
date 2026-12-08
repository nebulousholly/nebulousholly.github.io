export default function Ajuda({ abrir }) {
  return (
    <div className="sobre">
      <h2>Como navegar</h2>
      <ul className="formacao">
        <li>Clique duas vezes num ícone para abrir o app, ou use o dock lá embaixo.</li>
        <li>Arraste as janelas pela barra de título. Clique duas vezes nela para maximizar.</li>
        <li>Esc fecha a janela da frente.</li>
        <li>Troque as cores do sistema no widget Escolha um tema.</li>
        <li>No Terminal SQL, digite <code>tabelas</code> para ver o que dá para consultar.</li>
      </ul>
      {abrir && <p className="sobre__acoes"><button className="botao-escuro" onClick={() => abrir('terminal')}>Abrir o Terminal SQL</button></p>}
    </div>
  )
}
