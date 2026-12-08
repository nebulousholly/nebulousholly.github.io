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
export const fotos = []

// Certificados e diplomas. Acrescente os cursos que você concluir.
// Exemplo: { nome: 'Formação SQL', emissor: 'DIO', ano: 2025, link: 'https://...' }
export const certificados = [
  { nome: 'Técnico em Assistente Administrativo', emissor: 'Senac RJ', ano: 2025, link: null },
]

// Stack de dados: o caminho do dado, da coleta à decisão.
// 'onde' lista onde já usei (experiências e projetos). Vazio = ainda no radar.
export const etapas = [
  {
    id: 'coleta', cor: '#D9921E', nome: 'Coleta e integração', resumo: 'Trazer o dado de onde ele nasce',
    ferramentas: [
      { nome: 'APIs REST', sim: 'Api', desc: 'Buscar dados de sistemas e serviços externos.', onde: ['DM9', 'LiveBus', 'Dashboard de vendas'] },
      { nome: 'n8n', sim: 'N8', desc: 'Automatizar fluxos que movem dados entre sistemas.', onde: ['DM9'] },
      { nome: 'Dados abertos (GTFS)', sim: 'Gt', desc: 'Dados públicos, como horários e trajetos de transporte.', onde: ['LiveBus', 'Este portfólio'] },
      { nome: 'Web scraping', sim: 'Ws', desc: 'Extrair dados de páginas web (BeautifulSoup, Playwright).', onde: [] },
      { nome: 'Airbyte', sim: 'Ab', desc: 'Conectores prontos para levar dados até o banco.', onde: [] },
    ],
  },
  {
    id: 'armazenamento', cor: '#2F6FB0', nome: 'Bancos e SQL', resumo: 'Guardar e consultar',
    ferramentas: [
      { nome: 'SQL', sim: 'Sq', desc: 'A língua para consultar e cruzar dados.', onde: ['DM9', 'Dashboard de vendas', 'Este portfólio'] },
      { nome: 'PostgreSQL', sim: 'Pg', desc: 'Banco relacional de código aberto.', onde: ['DM9', 'Dashboard de vendas'] },
      { nome: 'SQLite', sim: 'Sl', desc: 'Banco leve; roda até no navegador, como no Terminal SQL daqui.', onde: ['Este portfólio'] },
      { nome: 'MySQL', sim: 'My', desc: 'Banco relacional muito usado em sistemas web.', onde: [] },
      { nome: 'SQL Server', sim: 'Ms', desc: 'Banco da Microsoft, comum em empresas.', onde: [] },
      { nome: 'Oracle (PL/SQL)', sim: 'Or', desc: 'Banco corporativo e sua linguagem de procedures.', onde: [] },
      { nome: 'BigQuery', sim: 'Bq', desc: 'Data warehouse do Google Cloud.', onde: [] },
      { nome: 'Snowflake', sim: 'Sf', desc: 'Data warehouse na nuvem.', onde: [] },
      { nome: 'MongoDB', sim: 'Mg', desc: 'Banco de documentos (NoSQL).', onde: [] },
    ],
  },
  {
    id: 'transformacao', cor: '#7A5BC4', nome: 'Transformação (ETL)', resumo: 'Limpar, juntar e preparar',
    ferramentas: [
      { nome: 'Python', sim: 'Py', desc: 'Linguagem para tratar dados e automatizar rotinas.', onde: ['DM9', 'LiveBus', 'Comparador de Textos', 'Redija', 'Dashboard de vendas', 'Este portfólio'] },
      { nome: 'Limpeza de dados', sim: 'Ld', desc: 'Corrigir, padronizar e validar antes de analisar.', onde: ['DM9', 'LiveBus'] },
      { nome: 'Pandas', sim: 'Pd', desc: 'Biblioteca Python para tabelas e análise.', onde: [] },
      { nome: 'Power Query', sim: 'Pq', desc: 'Tratamento de dados dentro do Excel e do Power BI.', onde: [] },
      { nome: 'dbt', sim: 'Db', desc: 'Transformações em SQL com versionamento e testes.', onde: [] },
      { nome: 'Apache Airflow', sim: 'Af', desc: 'Agendar e orquestrar pipelines.', onde: [] },
      { nome: 'Apache Spark', sim: 'Sp', desc: 'Processar grandes volumes de dados (PySpark).', onde: [] },
      { nome: 'Databricks', sim: 'Dk', desc: 'Plataforma de dados e Spark na nuvem.', onde: [] },
    ],
  },
  {
    id: 'analise', cor: '#1F8F75', nome: 'Análise e estatística', resumo: 'Encontrar o que os números dizem',
    ferramentas: [
      { nome: 'Excel', sim: 'Xl', desc: 'Planilhas, tabelas dinâmicas e fórmulas.', onde: ['DM9', 'Rio Terminais'] },
      { nome: 'KPIs', sim: 'Kp', desc: 'Definir e acompanhar os indicadores que importam.', onde: ['DM9', 'BM Atacadista', 'Rio Terminais'] },
      { nome: 'NLP e TF-IDF', sim: 'Nl', desc: 'Medir e comparar textos com processamento de linguagem.', onde: ['Comparador de Textos', 'Redija'] },
      { nome: 'Google Sheets', sim: 'Gs', desc: 'Planilhas colaborativas na nuvem.', onde: [] },
      { nome: 'Estatística', sim: 'Es', desc: 'Média, dispersão, correlação e testes de hipótese.', onde: [] },
      { nome: 'NumPy', sim: 'Np', desc: 'Cálculo numérico em Python.', onde: [] },
      { nome: 'Jupyter', sim: 'Ju', desc: 'Cadernos para explorar dados passo a passo.', onde: [] },
      { nome: 'scikit-learn', sim: 'Sk', desc: 'Modelos de machine learning em Python.', onde: [] },
      { nome: 'Testes A/B', sim: 'Ts', desc: 'Comparar duas versões e medir qual funciona melhor.', onde: [] },
    ],
  },
  {
    id: 'visualizacao', cor: '#D0553B', nome: 'Visualização e BI', resumo: 'Mostrar para quem decide',
    ferramentas: [
      { nome: 'Power BI', sim: 'Bi', desc: 'Dashboards e relatórios da Microsoft.', onde: ['DM9'] },
      { nome: 'Dashboards web', sim: 'Dw', desc: 'Painéis próprios em JavaScript, sob medida.', onde: ['Dashboard de vendas', 'LiveBus', 'Este portfólio'] },
      { nome: 'Leaflet', sim: 'Lf', desc: 'Mapas interativos, como o do LiveBus.', onde: ['LiveBus', 'Este portfólio'] },
      { nome: 'DAX', sim: 'Dx', desc: 'Linguagem de medidas e cálculos do Power BI.', onde: [] },
      { nome: 'Tableau', sim: 'Tb', desc: 'Ferramenta de BI e visualização.', onde: [] },
      { nome: 'Looker Studio', sim: 'Lk', desc: 'Relatórios gratuitos do Google.', onde: [] },
      { nome: 'Metabase', sim: 'Mb', desc: 'BI de código aberto direto sobre o banco.', onde: [] },
      { nome: 'Matplotlib e Seaborn', sim: 'Mp', desc: 'Gráficos em Python.', onde: [] },
      { nome: 'Plotly', sim: 'Pl', desc: 'Gráficos interativos em Python e JavaScript.', onde: [] },
    ],
  },
  {
    id: 'engenharia', cor: '#4F6275', nome: 'Engenharia e nuvem', resumo: 'Fazer tudo rodar sozinho',
    ferramentas: [
      { nome: 'Git e GitHub', sim: 'Gh', desc: 'Versionar código e colaborar.', onde: ['LiveBus', 'Comparador de Textos', 'Redija', 'Este portfólio'] },
      { nome: 'GitHub Actions', sim: 'Ga', desc: 'Automatizar tarefas, como a coleta de hora em hora do BRT.', onde: ['Este portfólio'] },
      { nome: 'Docker', sim: 'Dc', desc: 'Empacotar aplicações para rodar em qualquer lugar.', onde: ['LiveBus'] },
      { nome: 'FastAPI', sim: 'Fa', desc: 'Criar APIs em Python.', onde: ['LiveBus', 'Comparador de Textos'] },
      { nome: 'JavaScript e React', sim: 'Js', desc: 'Interfaces web, como este portfólio.', onde: ['Comparador de Textos', 'Dashboard de vendas', 'Este portfólio'] },
      { nome: 'Monitoramento (Zabbix)', sim: 'Zb', desc: 'Acompanhar servidores e redes em tempo real.', onde: ['Olá Fibra'] },
      { nome: 'Linux', sim: 'Lx', desc: 'Sistema dos servidores e da maior parte da nuvem.', onde: [] },
      { nome: 'AWS', sim: 'Aw', desc: 'Nuvem da Amazon (S3, Redshift, Glue).', onde: [] },
      { nome: 'Azure', sim: 'Az', desc: 'Nuvem da Microsoft (Data Factory, Synapse).', onde: [] },
      { nome: 'Google Cloud', sim: 'Gc', desc: 'Nuvem do Google.', onde: [] },
    ],
  },
  {
    id: 'negocio', cor: '#B0467A', nome: 'Negócio', resumo: 'Entender o que o dado significa',
    ferramentas: [
      { nome: 'Marketplaces', sim: 'Mk', desc: 'Operação na Shopee, no TikTok Shop e no Mercado Livre.', onde: ['BM Atacadista'] },
      { nome: 'ACOS e TACOS', sim: 'Ac', desc: 'Retorno do investimento em anúncios.', onde: ['BM Atacadista'] },
      { nome: 'Estoque e margem', sim: 'Em', desc: 'Controle de estoque, custo, margem e lucro.', onde: ['BM Atacadista', 'Rio Terminais'] },
      { nome: 'Rotinas administrativas', sim: 'Ra', desc: 'Processos, documentos e controles do dia a dia.', onde: ['Rio Terminais'] },
    ],
  },
]

// Lista simples (usada pelo Terminal SQL): só o que já uso.
export const stack = etapas.flatMap((e) => e.ferramentas.filter((f) => f.onde.length).map((f) => ({ nome: f.nome, area: e.nome, onde: f.onde })))

// App Estudando agora.
export const estudos = [
  { titulo: 'Engenharia de Software', texto: 'Bacharelado concluído na UNINTER em 2026. O diploma está em emissão.' },
  { titulo: 'TCC: Comparador de Textos', texto: 'Aplicação que compara documentos com 7 métricas de similaridade e um índice que explica o peso de cada uma.' },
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
