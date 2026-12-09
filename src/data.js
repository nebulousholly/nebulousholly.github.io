// Todo o conteúdo do portfólio fica aqui. Para atualizar o site, edite este arquivo.

export const perfil = {
  nome: 'Alexsander Dias',
  titulo: 'Analista de Dados',
  cidade: 'Rio de Janeiro',
  frase: 'Transformo dados operacionais em dashboards, indicadores e automações que ajudam a decidir.',
  bio: 'Analista de dados no Rio. Trabalho com SQL, Python e Power BI na DM9 e cuido dos dados de e-commerce da BM Atacadista na Shopee, no TikTok Shop e no Mercado Livre. Formado em Engenharia de Software pela UNINTER.',
  foto: './foto.jpg', // coloque sua foto em public/foto.jpg (sem ela, aparecem as iniciais)
  linkedin: 'https://www.linkedin.com/in/alexsanderdias',
  github: 'https://github.com/nebulousholly',
  email: 'alexsanderdiascunha@gmail.com',
  disponibilidade: 'Aberto a vagas de Analista de Dados ou BI, no Rio, híbrido ou remoto.',
}

export const sobre = [
  'Comecei organizando planilhas como jovem aprendiz. Hoje trabalho com dados todos os dias: pego informação operacional bagunçada e transformo em dashboards e indicadores que a gestão usa para decidir.',
  'Na DM9 Soluções Empresariais, escrevo e mantenho consultas SQL e integrações em PostgreSQL, construo relatórios em Power BI e Excel e automatizo rotinas com Python e n8n.',
  'Em paralelo, cuido dos dados e da operação de e-commerce da BM Atacadista na Shopee, no TikTok Shop e no Mercado Livre: KPIs de vendas, ACOS e TACOS, análise de produtos e um sistema de gestão que desenvolvi para controlar vendas, estoque e margens.',
  'Antes disso passei por infraestrutura de redes, o que me deu uma visão de ponta a ponta: do servidor ao gráfico. Sou formado em Engenharia de Software pela UNINTER (2026), com o diploma em emissão.',
]

export const competencias = [
  { area: 'Dados e BI', itens: ['SQL', 'PostgreSQL', 'Power BI', 'Excel', 'Dashboards', 'KPIs', 'Limpeza de dados'] },
  { area: 'Python e automação', itens: ['Python', 'n8n', 'FastAPI', 'Integração com APIs', 'Docker', 'Git'] },
  { area: 'E-commerce', itens: ['Marketplaces', 'ACOS e TACOS', 'Gestão de estoque', 'Margens e lucro', 'Criativos'] },
  { area: 'Web', itens: ['JavaScript', 'React', 'Next.js', 'HTML e CSS'] },
  { area: 'Infraestrutura', itens: ['Redes', 'Zabbix', 'Firewalls', 'Virtualização', 'Suporte técnico'] },
]

// Mais recente primeiro.
export const experiencias = [
  {
    cargo: 'Analista de Dados e E-commerce', empresa: 'BM Atacadista', tipo: 'Freelance',
    inicio: '2026-08', fim: null,
    pontos: [
      'Acompanho os KPIs de vendas e monto relatórios para decisões de preço, estoque e investimento.',
      'Analiso ACOS e TACOS das campanhas pagas e o desempenho de cada produto.',
      'Desenvolvi um sistema web que centraliza vendas, estoque, margens e lucro da operação.',
      'Monitoro as lojas na Shopee, no TikTok Shop e no Mercado Livre e produzo os criativos dos anúncios.',
    ],
  },
  {
    cargo: 'Assistente em Análise de Dados', empresa: 'DM9 Soluções Empresariais', tipo: 'Tempo integral',
    inicio: '2026-06', fim: null,
    pontos: [
      'Desenvolvo e mantenho consultas SQL, bases e integrações em PostgreSQL.',
      'Crio dashboards e relatórios gerenciais em Power BI e Excel.',
      'Automatizo rotinas de dados com Python e n8n.',
    ],
  },
  {
    cargo: 'Estagiário em Análise de Dados', empresa: 'DM9 Soluções Empresariais', tipo: 'Estágio',
    inicio: '2026-02', fim: '2026-06',
    pontos: [
      'Analisei os dados operacionais da abertura de contas de um parceiro do C6 Bank.',
      'Estruturei bases e criei relatórios e dashboards de acompanhamento.',
    ],
  },
  {
    cargo: 'Estagiário em Redes e Infraestrutura', empresa: 'Olá Fibra', tipo: 'Estágio',
    inicio: '2025-09', fim: '2026-02',
    pontos: [
      'Configurei roteadores, switches, access points e firewalls.',
      'Monitorei a rede com Zabbix e atendi chamados de usuários.',
    ],
  },
  {
    cargo: 'Jovem Aprendiz Administrativo', empresa: 'Rio Terminais', tipo: 'Aprendiz',
    inicio: '2024-09', fim: '2025-10',
    pontos: ['Criei planilhas em Excel e dashboards para acompanhar indicadores, estoque e pedidos.'],
  },
]

export const formacao = [
  { curso: 'Bacharelado em Engenharia de Software', instituicao: 'UNINTER', inicio: '2022', conclusao: '2026-12', nota: 'Concluído, diploma em emissão' },
  { curso: 'Técnico em Assistente Administrativo', instituicao: 'Senac RJ', inicio: '2024', conclusao: '2025' },
]

export const projetos = [
  {
    id: 'livebus', nome: 'LiveBus', ano: 2026, categoria: 'Dados abertos',
    resumo: 'Ônibus e BRT do Rio em tempo real num mapa.',
    problema: 'Quem pega BRT no Rio não sabe onde o próximo ônibus está nem quanto falta para chegar.',
    solucao: 'Uma API em FastAPI consulta o GPS público da prefeitura, normaliza os dados e guarda em cache; o front-end em Next.js mostra os veículos no mapa, atualizando a cada 20 segundos, com busca de linhas e planejador de viagem.',
    stack: ['Python', 'FastAPI', 'Next.js', 'Leaflet', 'Docker', 'GTFS'],
    link: 'https://github.com/nebulousholly/LiveBus',
  },
  {
    id: 'tcc', nome: 'Comparador de Textos', ano: 2026, categoria: 'TCC',
    resumo: 'Compara documentos com 7 métricas de similaridade e um índice explicável.',
    problema: 'Ferramentas de similaridade dão um número só, sem explicar de onde ele vem.',
    solucao: 'Aplicação web que lê PDF, DOCX ou TXT, calcula 7 métricas (incluindo TF-IDF) e combina tudo num Índice Geral de Similaridade que mostra o peso de cada métrica.',
    stack: ['Python', 'FastAPI', 'React', 'TF-IDF', 'NLP'],
    link: 'https://github.com/nebulousholly/Comparador-de-Textos---TCC',
  },
  {
    id: 'redija', nome: 'Redija', ano: 2025, categoria: 'NLP',
    resumo: 'Assistente para a redação do ENEM com 90% de precisão, sem API paga.',
    problema: 'Estudantes precisam de retorno sobre a redação do ENEM, e as ferramentas com IA costumam ser pagas.',
    solucao: 'Assistente em Python que usa recuperação de informação para orientar a redação, com Precisão@1 de 90% e sem depender de API paga.',
    stack: ['Python', 'Recuperação de informação', 'NLP'],
    link: 'https://github.com/nebulousholly/redija',
  },
  {
    id: 'vendas', nome: 'Dashboard de vendas', ano: 2025, categoria: 'BI',
    resumo: 'Metas, ranking de vendedores e canais de conversão num painel diário.',
    problema: 'A equipe comercial acompanhava metas em planilhas soltas, sem ver o dia em tempo real.',
    solucao: 'Painel com meta, realizado e faltante do dia, ranking diário e mensal de vendedores, canais de conversão e gráficos por dia, consultando APIs externas e um banco PostgreSQL.',
    stack: ['Python', 'PostgreSQL', 'JavaScript', 'HTML e CSS'],
    link: null,
  },
]

// Idiomas (como estão no LinkedIn).
export const idiomas = [
  { idioma: 'Português', nivel: 'Fluente ou nativo' },
  { idioma: 'Inglês', nivel: 'Intermediário' },
]

// Fotos do app Fotos. Coloque os arquivos em public/fotos/ e liste aqui.
// Exemplo: { src: './fotos/setup.jpg', legenda: 'Meu setup de estudos' }
export const fotos = [
  { src: './fotos/01-lamen.jpg', legenda: 'Lámen' },
  { src: './fotos/02-pelucias.jpg', legenda: 'Máquina de pelúcias' },
  { src: './fotos/03-eu.jpg', legenda: 'Eu' },
  { src: './fotos/04-estadio.jpg', legenda: 'Estádio antes do show' },
  { src: './fotos/05-show.jpg', legenda: 'Show' },
  { src: './fotos/06-lamen-karaage.jpg', legenda: 'Lámen e karaage' },
  { src: './fotos/07-neon.jpg', legenda: 'Luz neon' },
  { src: './fotos/08-fliperama.jpg', legenda: 'Fliperama' },
  { src: './fotos/09-bebidas.jpg', legenda: 'Bebidas japonesas' },
  { src: './fotos/10-predio.jpg', legenda: 'Prédio antigo' },
]

// Certificados e diplomas. Acrescente os cursos que você concluir.
// Exemplo: { nome: 'Formação SQL', emissor: 'DIO', ano: 2025, link: 'https://...' }
export const certificados = [
  { nome: 'Técnico em Assistente Administrativo', emissor: 'Senac RJ', ano: 2025, link: null },
]

// Minha stack, por área. 'logo' = arquivo em public/stack/<logo>.svg.
// 'onde' = onde usei (experiências, projetos ou faculdade).
export const minhaStack = [
  {
    area: 'Dados e BI',
    itens: [
      { nome: 'SQL', logo: 'sql', onde: ['DM9', 'Dashboard de vendas', 'Este portfólio'] },
      { nome: 'PostgreSQL', logo: 'postgresql', onde: ['DM9', 'Dashboard de vendas'] },
      { nome: 'SQLite', logo: 'sqlite', onde: ['Este portfólio'] },
      { nome: 'Power BI', logo: 'powerbi', onde: ['DM9'] },
      { nome: 'Excel', logo: 'excel', onde: ['DM9', 'Rio Terminais'] },
      { nome: 'Pandas', logo: 'pandas', onde: ['Faculdade'] },
      { nome: 'NumPy', logo: 'numpy', onde: ['Faculdade'] },
      { nome: 'Jupyter', logo: 'jupyter', onde: ['Faculdade'] },
      { nome: 'Matplotlib', logo: 'matplotlib', onde: ['Faculdade'] },
    ],
  },
  {
    area: 'Python e automação',
    itens: [
      { nome: 'Python', logo: 'python', onde: ['DM9', 'LiveBus', 'Comparador de Textos', 'Redija', 'Dashboard de vendas'] },
      { nome: 'n8n', logo: 'n8n', onde: ['DM9'] },
      { nome: 'FastAPI', logo: 'fastapi', onde: ['LiveBus', 'Comparador de Textos'] },
      { nome: 'APIs REST', logo: 'openapi', onde: ['DM9', 'LiveBus', 'Dashboard de vendas'] },
      { nome: 'scikit-learn (TF-IDF)', logo: 'scikitlearn', onde: ['Comparador de Textos'] },
    ],
  },
  {
    area: 'Web',
    itens: [
      { nome: 'JavaScript', logo: 'javascript', onde: ['Dashboard de vendas', 'Este portfólio'] },
      { nome: 'TypeScript', logo: 'typescript', onde: ['Faculdade', 'Projetos pessoais'] },
      { nome: 'React', logo: 'react', onde: ['Comparador de Textos', 'Este portfólio'] },
      { nome: 'Next.js', logo: 'nextjs', onde: ['LiveBus'] },
      { nome: 'Node.js', logo: 'nodejs', onde: ['Faculdade', 'Projetos pessoais'] },
      { nome: 'Prisma', logo: 'prisma', onde: ['Faculdade', 'Projetos pessoais'] },
      { nome: 'HTML e CSS', logo: 'html5', onde: ['Dashboard de vendas', 'Este portfólio'] },
      { nome: 'Leaflet', logo: 'leaflet', onde: ['LiveBus', 'Este portfólio'] },
    ],
  },
  {
    area: 'Infra e ferramentas',
    itens: [
      { nome: 'Git', logo: 'git', onde: ['Todos os projetos'] },
      { nome: 'GitHub', logo: 'github', onde: ['Todos os projetos'] },
      { nome: 'GitHub Actions', logo: 'githubactions', onde: ['Este portfólio'] },
      { nome: 'Docker', logo: 'docker', onde: ['LiveBus'] },
      { nome: 'Zabbix', logo: 'zabbix', onde: ['Olá Fibra'] },
    ],
  },
  {
    area: 'Engenharia de software',
    itens: [
      { nome: 'UML', logo: 'uml', onde: ['Faculdade'] },
      { nome: 'Scrum', logo: 'scrum', onde: ['Faculdade'] },
    ],
  },
  {
    area: 'E-commerce',
    itens: [
      { nome: 'Shopee', logo: 'shopee', onde: ['BM Atacadista'] },
      { nome: 'Mercado Livre', logo: 'mercadolivre', onde: ['BM Atacadista'] },
      { nome: 'TikTok Shop', logo: 'tiktok', onde: ['BM Atacadista'] },
    ],
  },
]

// App Estudando agora.
export const estudos = [
  {
    titulo: 'Pós-graduação em Ciência de Dados', tipo: 'Pós-graduação', icone: 'dados',
    texto: 'Para ir além do relatório: usar os dados para prever o que vem depois.',
    temas: ['Estatística', 'Machine learning', 'Engenharia de dados', 'Python'],
  },
  {
    titulo: 'Técnico em Automação Industrial', tipo: 'Curso técnico', icone: 'automacao',
    texto: 'Entender de onde vêm os dados de uma operação: sensores, controladores e sistemas industriais.',
    temas: ['Sensores', 'CLP', 'Sistemas supervisórios', 'Redes industriais'],
  },
]

// Posts do LinkedIn.
export const posts = [
  {
    titulo: 'Dashboard de vendas',
    resumo: 'Como montei um painel com meta, realizado e faltante do dia, ranking de vendedores e canais de conversão.',
    link: 'https://www.linkedin.com/in/alexsanderdias/recent-activity/all/',
  },
]

// Widget da estação: a linha e a estação mais perto de casa.
export const minhaEstacao = { linha: '17', estacao: 'Parque São Paulo' }

// Widget de música: cole aqui o link de uma playlist pública ou de um álbum do Spotify
// (Compartilhar > Copiar link). Vazio = widget mostra o aviso.
export const musica = { spotify: 'https://open.spotify.com/album/742eAldb4AJKLoPgJhGRE7' }
