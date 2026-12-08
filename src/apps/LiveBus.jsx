import { projetos } from '../data'
import { useBrt, MapaBrt } from './Brt'
import { IconeSeta } from '../Icons'
import { useSistema } from '../contexto'

// Vitrine do LiveBus: um celular mostrando os BRTs de agora, ao lado da explicação do projeto.
export default function LiveBus() {
  const p = projetos.find((x) => x.id === 'livebus')
  const { dados } = useBrt()
  const { abrir } = useSistema()
  return (
    <div className="livebus">
      <div className="celular" aria-hidden="true">
        <div className="celular__tela">
          <div className="celular__topo"><strong>LiveBus</strong><span>{dados ? `${dados.em_movimento} em movimento` : '...'}</span></div>
          <div className="celular__busca">Buscar linha ou estação</div>
          {dados && <MapaBrt dados={dados} compacto />}
          <div className="celular__cartao">
            <strong>{dados ? `Linha ${dados.linhas[0].linha}` : 'Linha'}</strong>
            <span>{dados ? `${dados.linhas[0].veiculos} ônibus agora, ${dados.linhas[0].velocidade_media_kmh.toLocaleString('pt-BR')} km/h em média` : ''}</span>
          </div>
        </div>
      </div>
      <div className="livebus__texto">
        <p className="destaque__rotulo">Projeto</p>
        <h2>{p.nome}</h2>
        <p>{p.problema}</p>
        <p>{p.solucao}</p>
        <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="sobre__acoes">
          <a className="botao-escuro" href={p.link} target="_blank" rel="noreferrer">Abrir no GitHub <IconeSeta /></a>
          <button className="botao-claro" onClick={() => abrir('brt')}>Ver o painel do BRT</button>
        </p>
        <p className="nota">O mapa do celular usa os dados reais do BRT desta hora.</p>
      </div>
    </div>
  )
}
