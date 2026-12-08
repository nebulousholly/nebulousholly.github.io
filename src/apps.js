import Sobre from './apps/Sobre'
import Projetos from './apps/Projetos'
import Experiencia from './apps/Experiencia'
import Curriculo from './apps/Curriculo'
import Certificados from './apps/Certificados'
import Stack from './apps/Stack'
import Estudos from './apps/Estudos'
import Posts from './apps/Posts'
import Terminal from './apps/Terminal'
import LiveBus from './apps/LiveBus'
import Brt from './apps/Brt'
import Fotos from './apps/Fotos'
import Fundo from './apps/Fundo'
import Contato from './apps/Contato'
import Config from './apps/Config'
import Lixeira from './apps/Lixeira'
import Ajuda from './apps/Ajuda'

// Ordem = ordem dos ícones na área de trabalho. noDock: fica só na área de trabalho.
export const APPS = [
  { id: 'sobre', nome: 'Sobre mim', titulo: 'Sobre mim', Comp: Sobre, w: 560, h: 560 },
  { id: 'projetos', nome: 'Projetos', titulo: 'Projetos', Comp: Projetos, w: 820, h: 520 },
  { id: 'experiencia', nome: 'Experiência', titulo: 'Experiência', Comp: Experiencia, w: 600, h: 560 },
  { id: 'curriculo', nome: 'Currículo', titulo: 'Currículo', Comp: Curriculo, w: 700, h: 620 },
  { id: 'certificados', nome: 'Certificados', titulo: 'Certificados', Comp: Certificados, w: 520, h: 420, noDock: true },
  { id: 'stack', nome: 'Stack', titulo: 'Stack de dados', Comp: Stack, w: 920, h: 640, noDock: true },
  { id: 'estudos', nome: 'Estudando agora', titulo: 'Estudando agora', Comp: Estudos, w: 640, h: 420, noDock: true },
  // guardado por enquanto:   { id: 'posts', nome: 'Posts', titulo: 'Posts', Comp: Posts, w: 520, h: 420, noDock: true },
  { id: 'terminal', nome: 'Terminal SQL', titulo: 'Terminal SQL', Comp: Terminal, w: 720, h: 480 },
  { id: 'livebus', nome: 'LiveBus', titulo: 'LiveBus', Comp: LiveBus, w: 1040, h: 640 },
  // guardado por enquanto:   { id: 'brt', nome: 'BRT agora', titulo: 'BRT Rio, agora', Comp: Brt, w: 900, h: 640 },
  { id: 'fotos', nome: 'Fotos', titulo: 'Fotos', Comp: Fotos, w: 680, h: 520 },
  // guardado por enquanto:   { id: 'fundo', nome: 'Plano de fundo', titulo: 'Plano de fundo', Comp: Fundo, w: 600, h: 520, noDock: true },
  { id: 'contato', nome: 'Contato', titulo: 'Contato', Comp: Contato, w: 460, h: 380 },
  // guardado por enquanto:   { id: 'config', nome: 'Configurações', titulo: 'Configurações', Comp: Config, w: 640, h: 440 },
  { id: 'lixeira', nome: 'Lixeira', titulo: 'Lixeira', Comp: Lixeira, w: 600, h: 440, noDock: true },
]

// Apps que só abrem pelo menu (sem ícone).
const OCULTOS = [{ id: 'ajuda', nome: 'Como navegar', titulo: 'Como navegar', Comp: Ajuda, w: 460, h: 400 }]

export const appPorId = Object.fromEntries([...APPS, ...OCULTOS].map((a) => [a.id, a]))
