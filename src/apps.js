import Sobre from './apps/Sobre'
import Projetos from './apps/Projetos'
import Experiencia from './apps/Experiencia'
import Terminal from './apps/Terminal'
import Dashboard from './apps/Dashboard'
import Brt from './apps/Brt'
import Contato from './apps/Contato'
import Ajuda from './apps/Ajuda'

// Ordem = ordem dos ícones na área de trabalho e no dock.
export const APPS = [
  { id: 'sobre', nome: 'Sobre mim', titulo: 'Sobre mim', Comp: Sobre, w: 560, h: 560 },
  { id: 'projetos', nome: 'Projetos', titulo: 'Projetos', Comp: Projetos, w: 780, h: 520 },
  { id: 'experiencia', nome: 'Experiência', titulo: 'Experiência', Comp: Experiencia, w: 600, h: 560 },
  { id: 'terminal', nome: 'Terminal SQL', titulo: 'Terminal SQL', Comp: Terminal, w: 720, h: 480 },
  { id: 'dashboard', nome: 'Dashboard', titulo: 'Dashboard de e-commerce', Comp: Dashboard, w: 760, h: 600 },
  { id: 'brt', nome: 'BRT agora', titulo: 'BRT Rio, agora', Comp: Brt, w: 560, h: 600 },
  { id: 'contato', nome: 'Contato', titulo: 'Contato', Comp: Contato, w: 460, h: 380 },
]

// Apps que só abrem pelo menu (sem ícone).
const OCULTOS = [{ id: 'ajuda', nome: 'Como navegar', titulo: 'Como navegar', Comp: Ajuda, w: 460, h: 400 }]

export const appPorId = Object.fromEntries([...APPS, ...OCULTOS].map((a) => [a.id, a]))
