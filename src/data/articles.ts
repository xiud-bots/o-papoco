import type { Article, BairroName, CategoryId } from '../types/news';

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'todas', label: 'Início' },
  { id: 'monteiro', label: 'Monteiro' },
  { id: 'bairros', label: 'Bairros' },
  { id: 'politica-calcada', label: 'Política de Calçada' },
  { id: 'policial-leve', label: 'Policial (Sem Gravidade)' },
  { id: 'clima-acude', label: 'Clima & Açude' },
  { id: 'esportes-duvidosos', label: 'Esportes Duvidosos' },
];

export const BAIRROS: BairroName[] = [
  'Centro',
  'Vila Santa Maria',
  'Vila Popular',
  'Alto da Bela Vista',
  'Jardim Boa Vista',
  'Lourdinha',
  'Vila Nova',
];

/**
 * Acervo de matérias fictícias de O Papoco.
 * Para adicionar novas matérias gradativamente, basta inserir um novo objeto no topo deste array.
 */
export const ARTICLES: Article[] = [
  {
    id: '1',
    slug: 'pomba-do-centro-tenta-abrir-conta-em-banco-apos-descobrir-pix',
    title:
      'Pomba do Centro é flagrada tentando abrir conta no banco após descobrir que milho agora aceita Pix',
    subtitle:
      'Ave residente da Praça João Pessoa passou 40 minutos bicando a porta giratória e exigiu senha preferencial alegando ser “patrimônio idoso da cidade”.',
    category: 'monteiro',
    categoryLabel: 'Monteiro',
    bairro: 'Centro',
    publishedAt: '2026-12-18T00:15:00-03:00',
    displayDate: 'Hoje, às 00:15',
    readTime: '2 min de leitura inútil',
    author: 'Zé Boato',
    authorRole: 'Correspondente da Praça',
    image: '/images/pomba-banco.jpg',
    imageCaption:
      'Suspeita posou para foto após ser barrada pelo detector de metais por carregar duas tampinhas de refrigerante no bico.',
    featured: 'hero',
    breaking: true,
    views: 4812,
    content: [
      'Uma cena altamente irrelevante e juridicamente indefinida movimentou a manhã desta quinta-feira no Centro de Monteiro. Uma pomba cinzenta de porte médio, velha conhecida dos bancos da Praça João Pessoa, tentou insistentemente atravessar a porta giratória de uma agência bancária carregando uma gravatinha vermelha improvisada com fita de presente.',
      'De acordo com testemunhas que aguardavam na fila para pagar boleto vencido, a ave ficou indignada ao saber que o vendedor de milho da esquina passou a aceitar pagamento instantâneo e que “fiado para passarinho” havia sido suspenso por tempo indeterminado.',
      '“Ela chegou toda alinhada, deu três bicadas no vidro e olhou para o segurança como quem diz: cadê minha prioridade?”, relatou Seu Manoel, aposentado que assistiu a tudo enquanto segurava um guarda-chuva num dia de sol de 35 graus.',
      'O gerente da unidade informou em nota que, embora respeite a clientela emplumada do Cariri, o sistema ainda não permite cadastro de CPF para pombos sem comprovante de residência em ninho regularizado.',
      'Após perceber que não sairia com o cartão de débito, a ave deu meia-volta, defecou estrategicamente sobre o capô de um carro recém-lavado e voou em direção à feira livre, onde pretende negociar um consórcio de farelo de biscoito.',
    ],
    editorNote:
      'A redação de O Papoco tentou entrevistar a pomba, mas ela exigiu cachê em pipoca doce e encerrou a coletiva.',
    comments: [
      {
        id: 'c1',
        author: 'Dona Socorro',
        bairro: 'Centro',
        timeAgo: 'há 18 min',
        text: 'Eu vi essa pomba semana passada escolhendo cuscuz! Tá mais esperta que meu sobrinho.',
        likes: 42,
      },
      {
        id: 'c2',
        author: 'Cicinho do Som',
        bairro: 'Vila Popular',
        timeAgo: 'há 7 min',
        text: 'Se ela fizer um Pix de 2 reais eu toco um forró pra ela no carro de som.',
        likes: 19,
      },
    ],
  },
  {
    id: '2',
    slug: 'cachorro-caramelo-vila-popular-assume-fiscalizacao-mototaxis',
    title:
      'Cachorro caramelo da Vila Popular assume fiscalização de mototáxis e exige cafuné como pedágio obrigatório',
    subtitle:
      'Condutores relatam que a tarifa de três segundos atrás da orelha é paga sem reclamação e tem muito mais apoio popular do que qualquer multa.',
    category: 'policial-leve',
    categoryLabel: 'Policial (Sem Gravidade)',
    bairro: 'Vila Popular',
    publishedAt: '2026-12-17T21:40:00-03:00',
    displayDate: 'Ontem, às 21:40',
    readTime: '3 min de enrolação',
    author: 'Claudete Sem Fonte',
    authorRole: 'Setorista de Calçada',
    image: '/images/caramelo-fiscal.jpg',
    imageCaption:
      'Fiscal “Bolinha” em serviço rigoroso na esquina da padaria; colete foi doado anonimamente por um borracheiro.',
    featured: 'secondary',
    breaking: true,
    views: 3920,
    content: [
      'Sem concurso público, sem portaria no Diário Oficial e usando apenas um colete refletivo tamanho P, um vira-lata caramelo conhecido como Bolinha assumiu o controle informal do trânsito na entrada da Vila Popular.',
      'Desde a última segunda-feira, nenhuma moto passa pela esquina próxima ao mercadinho sem cumprir a inspeção de rotina: o condutor precisa desligar o motor, descer ou esticar a mão e aplicar no mínimo três segundos de cafuné vigoroso atrás da orelha direita do fiscal.',
      '“Se tentar furar o bloqueio, ele late no tom de quem vai chamar o reboque e ainda corre atrás da roda por meio quarteirão”, explicou Juninho, mototaxista há seis anos em Monteiro.',
      'Moradores afirmam que o trânsito no local ficou estranhamente mais educado. Até entregadores apressados têm reduzido a velocidade para cumprir a exigência afetiva. Quando recebe biscoito de maisena como bônus, Bolinha libera passagem livre pelo resto da tarde.',
      'Questionado se há previsão de regulamentação da taxa de cafuné, ninguém soube responder porque absolutamente ninguém consultou órgão nenhum.',
    ],
    editorNote:
      'Tentamos aplicar um cafuné investigativo para validar a denúncia e confirmamos que o fiscal ronca baixinho quando coçam o queixo.',
    comments: [
      {
        id: 'c3',
        author: 'Naldo Motos',
        bairro: 'Vila Popular',
        timeAgo: 'há 1 hora',
        text: 'Melhor fiscal que o bairro já teve. Não aceita suborno em dinheiro, só em resto de galeto.',
        likes: 64,
      },
    ],
  },
  {
    id: '3',
    slug: 'buraco-jardim-boa-vista-ganha-nome-bolo-aniversario-padrinhos',
    title:
      'Buraco no Jardim Boa Vista ganha nome de batismo, bolo de aniversário e dois padrinhos após completar um ano sem asfalto',
    subtitle:
      'Batizado carinhosamente de “Cléber”, o buraco recebeu velinha acesa, guaraná morno e discurso emocionado de quem já tropeçou nele quatro vezes.',
    category: 'bairros',
    categoryLabel: 'Bairros',
    bairro: 'Jardim Boa Vista',
    publishedAt: '2026-12-17T18:10:00-03:00',
    displayDate: 'Ontem, às 18:10',
    readTime: '2 min de leitura duvidosa',
    author: 'Estagiário Anônimo',
    authorRole: 'Redação Sem Salário',
    image: '/images/buraco-aniversario.jpg',
    imageCaption:
      'Cléber comemorou seu primeiro aninho cercado por um cone emprestado e vizinhos em clima de confraternização.',
    featured: 'secondary',
    breaking: false,
    views: 3410,
    content: [
      'O que começou como uma pequena rachadura no asfalto do Jardim Boa Vista evoluiu para um membro oficial da vizinhança. Nesta semana, moradores se reuniram ao redor da cratera — já batizada de Cléber — para celebrar seu primeiro aniversário em grande estilo.',
      'A comemoração contou com um bolo simples de chocolate com cobertura dura, velinha número 1 equilibrada na borda da pavimentação e dois balões amarrados a um cone laranja que pertence à rua desde o São João passado.',
      '“No começo eu ficava com raiva porque meu chinelo arrebentou aqui dentro duas vezes. Mas depois a gente cria apego. Hoje Cléber já faz parte da família e até acumula água para os passarinhos beberem quando chove”, declarou Dona Tereza, madrinha oficial de consagração do buraco.',
      'Durante o parabéns, vizinhos aproveitaram para ler uma lista de resoluções para o segundo ano de Cléber, incluindo o sonho de não virar piscina olímpica em março e manter um tamanho modesto que caiba apenas uma roda de bicicleta.',
    ],
    editorNote:
      'O Papoco informa que não comeu do bolo porque a equipe chegou tarde e só sobrou farelo perto do meio-fio.',
  },
  {
    id: '4',
    slug: 'ventilador-alto-bela-vista-comeca-assoviar-forro-das-antigas',
    title:
      'Morador do Alto da Bela Vista jura que seu ventilador de coluna começou a assoviar músicas de forró das antigas',
    subtitle:
      'Segundo o dono, o aparelho de hélice azul só entra no ritmo na velocidade 3 e desafina levemente quando a energia pisca.',
    category: 'clima-acude',
    categoryLabel: 'Clima & Açude',
    bairro: 'Alto da Bela Vista',
    publishedAt: '2026-12-17T14:30:00-03:00',
    displayDate: 'Ontem, às 14:30',
    readTime: '2 min de puro vento',
    author: 'Prof. Vavá do Cariri',
    authorRole: 'Especialista em Ventania',
    image: '/images/ventilador-forro.jpg',
    imageCaption:
      'Aparelho suspeito durante apresentação vespertina na sala de estar; vizinhos já pedem bis pela janela.',
    breaking: true,
    views: 2845,
    content: [
      'O calor típico da tarde no Alto da Bela Vista parece ter despertado o lado artístico de um eletrodoméstico aparentemente comum. Desde terça-feira, o aposentado Seu Biu afirma que seu ventilador de plástico comprado em promoção em 2019 começou a assobiar introduções clássicas de forró romântico dos anos 90.',
      'Segundo o relato, na velocidade 1 o aparelho faz apenas um chiado tímido de sanfona cansada. Na velocidade 2, ensaia uma batida de zabumba na grade solta. Mas é na velocidade 3, com a função de girar travada para a esquerda, que a mágica acontece.',
      '“Ontem à noite eu fui dormir e ele começou a puxar um solo igualzinho ao de Mastruz com Leite. Eu não sabia se desligava da tomada ou se tirava o sofá pra dançar”, contou Seu Biu, visivelmente dividido entre o conforto térmico e a emoção musical.',
      'Um técnico em eletrônica da região foi chamado para avaliar o fenômeno, mas após ouvir 15 segundos da performance decidiu apenas bater palmas e cobrar a visita em café coado.',
    ],
    editorNote:
      'Especialistas consultados por nós (ninguém) afirmam que o problema pode ser apenas um parafuso frouxo com excelente gosto musical.',
  },
  {
    id: '5',
    slug: 'vila-santa-maria-cria-campeonato-piscar-devagar-poste-apagado',
    title:
      'Moradores da Vila Santa Maria criam campeonato de quem pisca mais devagar olhando para poste sem lâmpada',
    subtitle:
      'Sem absolutamente nada mais urgente às 16h de terça-feira, 14 vizinhos levaram cadeiras de fio para a calçada e oficializaram o torneio.',
    category: 'esportes-duvidosos',
    categoryLabel: 'Esportes Duvidosos',
    bairro: 'Vila Santa Maria',
    publishedAt: '2026-12-16T19:05:00-03:00',
    displayDate: '16/12, às 19:05',
    readTime: '3 min sem piscar',
    author: 'Tonho da Arquibancada',
    authorRole: 'Editor de Esportes Inexistentes',
    image: '/images/poste-apagado.jpg',
    imageCaption:
      'Competidores em concentração absoluta na calçada da Vila Santa Maria; arbitragem usou óculos de grau vencido.',
    breaking: false,
    views: 2510,
    content: [
      'A Vila Santa Maria entrou oficialmente no mapa das modalidades esportivas questionáveis nesta semana. Revoltados — porém com muito tempo livre — diante de um poste que está há três semanas sem acender, moradores decidiram transformar a escuridão em entretenimento competitivo.',
      'Batizada de I Copa Cariri de Contemplação Estática, a disputa reuniu 14 atletas amadores sentados em cadeiras de fio coloridas. A regra era simples: olhar fixamente para o topo do poste de concreto sem piscar, comentar o preço da carne ou checar grupos de WhatsApp.',
      'O grande vencedor da noite foi o jovem Mateus, estudante de informática, que suportou 4 minutos e 18 segundos sem piscar até começar a lacrimejar por causa de um mosquito que passava pelo local.',
      'Como prêmio, o campeão levou para casa uma extensão elétrica de dois metros sem plugue e o direito indiscutível de contar a história no churrasco da família pelos próximos cinco anos.',
    ],
  },
  {
    id: '6',
    slug: 'conselho-secreto-gatos-lourdinha-proibe-lencol-branco-varal',
    title:
      'Conselho secreto de gatos da Lourdinha proíbe varal com lençol branco em dias de vento forte por “falta de drama”',
    subtitle:
      'Testemunhas garantem que sete felinos em cima do muro emitiram miados sincronizados até a dona da casa trocar por uma rede listrada.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Lourdinha',
    publishedAt: '2026-12-16T11:20:00-03:00',
    displayDate: '16/12, às 11:20',
    readTime: '2 min de miado',
    author: 'Lúcia Fuxico',
    authorRole: 'Analista de Muros',
    image: '/images/conselho-gatos.jpg',
    imageCaption:
      'Bancada felina reunida em sessão extraordinária no muro da Rua Principal; quórum foi de 100%.',
    breaking: false,
    views: 2190,
    content: [
      'A política externa nos quintais da Lourdinha sofreu uma reviravolta silenciosa, porém firme. Moradores da rua principal afirmam que um colegiado composto por sete gatos de diferentes pelagens passou a legislar sobre o que pode ou não balançar no varal durante as rajadas de vento da tarde.',
      'O episódio mais tenso ocorreu quando Dona Creuza estendeu dois lençóis brancos lisos. Imediatamente, o conselho felino ocupou o topo do muro de tijolos e iniciou uma série de olhares de reprovação acompanhados de miados graves em uníssono.',
      '“Parecia que eu tinha ofendido a honra do bairro inteiro. Eles não derrubaram nada, só ficaram julgando com a cara fechada até eu tirar o lençol e colocar uma rede colorida de listras bem chamativas”, contou a moradora.',
      'Especialistas em comportamento de muros acreditam que os gatos consideram o tecido branco “sem emoção visual para perseguição imaginária” e recomendam aos moradores investir em roupas com estampas mais turbulentas.',
    ],
  },
  {
    id: '7',
    slug: 'padaria-vila-nova-testa-pao-frances-que-ja-vem-com-farelo-no-chao',
    title:
      'Padaria da Vila Nova testa pão francês que já vem com farelo no chão para economizar tempo do cliente',
    subtitle:
      'Inovação polêmica divide opiniões no café da manhã: enquanto apressados elogiam, vassouras do bairro ameaçam entrar em greve.',
    category: 'bairros',
    categoryLabel: 'Bairros',
    bairro: 'Vila Nova',
    publishedAt: '2026-12-15T07:50:00-03:00',
    displayDate: '15/12, às 07:50',
    readTime: '2 min crocantes',
    author: 'Padeiro Infiltrado',
    authorRole: 'Repórter de Balcão',
    image: '/images/padaria-farelo.jpg',
    imageCaption:
      'Área de degustação matinal na Vila Nova após implementação do projeto “Farelo Antecipado”.',
    breaking: false,
    views: 1875,
    content: [
      'Em busca de otimizar a rotina matinal dos moradores da Vila Nova, uma padaria tradicional lançou nesta semana uma linha experimental de pão francês cujo principal diferencial é eliminar a etapa intermediária de sujar a cozinha em casa.',
      'Batizado de “Pão Já Farelando”, o produto sai do forno com casca estrategicamente estaladiça ao ponto de liberar 70% de suas migalhas diretamente no piso da padaria antes mesmo de chegar ao saco de papel.',
      '“O cliente já pisa na crocância aqui no balcão, leva o miolo pra casa e não briga com ninguém na mesa do café”, explicou o gerente, que preferiu não revelar a receita secreta do forno desregulado.',
      'Embora parte do público jovem tenha aprovado a praticidade, o sindicato informal das donas de casa e das vassouras de piaçava da Vila Nova emitiu nota de repúdio classificando a ideia como “preguiça gourmetizada”.',
    ],
  },
];
