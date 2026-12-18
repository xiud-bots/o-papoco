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
  'Zona Rural',
];

/**
 * Acervo de matérias fictícias de O Papoco.
 * Para adicionar novas matérias gradativamente, basta inserir um novo objeto no topo deste array.
 */
export const ARTICLES: Article[] = [
  {
    id: '24',
    slug: 'adriano-cobra-apoiadores-em-grupo-e-dispara-quem-nao-ta-comigo-ta-contra-mim',
    title:
      'Em grupo da campanha, Adriano sobe o tom com apoiadores vistos com rivais e áudio viraliza: “Quem não tá comigo, tá contra mim!”',
    subtitle:
      'Gravação atribuída ao candidato passou a circular por toda Monteiro após supostas visitas de concorrentes a aliados gerarem clima de ultimato nos bastidores.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T20:35:00-03:00',
    displayDate: 'Agora mesmo',
    readTime: '2 min + áudio vazado',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/adriano-poderoso.jpg',
    imagePortrait: true,
    imageCaption:
      'Áudio atribuído a Adriano O Poderoso circulou nos grupos de Monteiro após flagras de visitas de candidatos adversários.',
    audio: {
      title: 'Áudio atribuído a Adriano no grupo da campanha',
      oggSrc: '/audio/audio-adriano-quem-nao-ta-comigo.ogg',
      mp3Src: '/audio/audio-adriano-quem-nao-ta-comigo.mp3',
      transcript: 'Porque eu digo logo: quem não tá comigo, tá contra mim.',
    },
    featured: 'hero',
    breaking: true,
    views: 22980,
    content: [
      'O clima interno na campanha de Adriano O Poderoso ficou ainda mais tenso nesta noite. Após circularem relatos de que alguns apoiadores teriam sido vistos recebendo visitas de outros candidatos na calçada de casa, mensagens acaloradas teriam tomado conta do grupo oficial da chapa.',
      'No centro da repercussão está um áudio curto, atribuído ao próprio candidato, que rapidamente vazou para além dos muros da campanha e passou a ser compartilhado por toda Monteiro.',
      'Sem rodeios, a gravação traz o recado direto aos indecisos e aos anfitriões de última hora: “Porque eu digo logo: quem não tá comigo, tá contra mim”, dispara a voz atribuída a Adriano, em tom de ultimato político.',
      'Nos bastidores, o episódio é visto como reflexo direto da disputa acirrada por cabos eleitorais e da caminhada noturna de Geovane Jr pelas ruas do bairro — que acendeu o alerta vermelho na coordenação de Adriano.',
      'Enquanto aliados tentam garantir no grupo que só ofereceram um copo d’água aos visitantes da oposição, eleitores do Centro comentam que o nível de cobrança de fidelidade em Monteiro já está maior que reunião de condomínio.',
    ],
    editorNote:
      'A redação tentou confirmar se alguém saiu do grupo depois do áudio, mas o administrador trancou as mensagens apenas para envio de figurinha do candidato.',
    comments: [
      {
        id: 'c24-1',
        author: 'Chico da Praça',
        bairro: 'Centro',
        timeAgo: 'há 2 min',
        text: 'Se receber visita na calçada já dá bronca no grupo, imagina quem tomar café com o adversário kkkkk',
        likes: 189,
      },
      {
        id: 'c24-2',
        author: 'Dona Rita',
        bairro: 'Vila Popular',
        timeAgo: 'há 1 min',
        text: 'Cada hora vaza um áudio novo nessa cidade, não dá nem tempo de piscar!',
        likes: 103,
      },
    ],
  },
  {
    id: '23',
    slug: 'campanhas-de-geovanne-e-adriano-brigam-por-apoio-do-cabo-eleitoral-guilherme',
    title:
      'Campanhas de Geovanne e Adriano brigam por apoio do cabo eleitoral Guilherme; discussão acalorada quase chega às vias de fato',
    subtitle:
      'Considerado peça-chave nos grupos da cidade, articulador virou alvo de disputa intensa entre os dois candidatos, que elevaram o tom na calçada e precisaram ser separados pela turma do deixa-disso.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T20:18:00-03:00',
    displayDate: 'Hoje, às 20:18',
    readTime: '2 min de bate-boca eleitoral',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/cabo-eleitoral-guilherme.jpg',
    imagePortrait: true,
    imageCaption:
      'Cabo eleitoral Guilherme, disputado voto a voto e figurinha a figurinha pelas campanhas de Geovanne Jr e Adriano Poderoso.',
    featured: 'secondary',
    breaking: true,
    views: 21430,
    content: [
      'A noite desta sexta-feira esquentou além da conta na disputa eleitoral de Monteiro. As campanhas de Geovanne Jr e Adriano O Poderoso protagonizaram uma briga acalorada pela conquista do apoio de um único nome considerado estratégico nos bastidores: o cabo eleitoral Guilherme.',
      'De acordo com testemunhas que acompanhavam a movimentação entre o Centro e a Vila Popular, os dois grupos vinham tentando convencer Guilherme há horas — com promessas que incluíam vaga na linha de frente da carreata, controle do grupo de WhatsApp e lugar reservado perto da caixa de som.',
      'O clima saiu do controle quando representantes das duas chapas — e os próprios candidatos — se encontraram na mesma esquina tentando puxar o cabo eleitoral para o seu lado. A discussão subiu rapidamente de volume, sobrou dedo em riste, troca de acusações sobre santinhos e mochilas suspeitas, e por muito pouco o debate de calçada não terminou nas vias de fato.',
      'Moradores que tomavam refrigerante na calçada intervieram a tempo de acalmar os ânimos, lembrando que a eleição de O Papoco só aceita confronto no gogó e no jingle de paredão.',
      'Procurado após o tumulto, Guilherme limitou-se a tirar uma selfie tranquila no espelho e deixou no ar qual campanha vai receber seu voto e sua força de articulação antes da próxima virada de madrugada.',
    ],
    editorNote:
      'Segundo analistas imaginários do Cariri, quem conquistar o apoio de Guilherme ganha automaticamente mais 48 figurinhas exclusivas no grupo da campanha.',
    comments: [
      {
        id: 'c23-1',
        author: 'Zeca da Banca',
        bairro: 'Centro',
        timeAgo: 'há 2 min',
        text: 'Se Guilherme fechar com um dos lados, a eleição acaba hoje mesmo! O passe do homem tá valorizado demais!',
        likes: 171,
      },
      {
        id: 'c23-2',
        author: 'Naldo Motos',
        bairro: 'Vila Popular',
        timeAgo: 'há 1 min',
        text: 'Ainda bem que separaram antes da confusão, senão ia faltar gelo na padaria!',
        likes: 95,
      },
    ],
  },
  {
    id: '22',
    slug: 'geovane-jr-e-flagrado-em-caminhada-noturna-com-mochila-suspeita-e-oposicao-reage',
    title:
      'Geovane Jr é flagrado em caminhada de campanha carregando “mochila” suspeita e oposição aponta fachada para compra de votos',
    subtitle:
      'Visitando eleitores à noite pelas ruas de paralelepípedo, candidato carregava volume em formato curioso que gerou boatos de propina; rivais garantem não temer demonstração de força política.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Vila Popular',
    publishedAt: '2026-12-18T20:04:00-03:00',
    displayDate: 'Hoje, às 20:04',
    readTime: '2 min de caminhada noturna',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/geovane-caminhada-mochila.jpg',
    imagePortrait: true,
    imageCaption:
      'Registro noturno mostra o candidato Geovane Jr caminhando pelas ruas do bairro carregando uma misteriosa “mochila” em formato de violão.',
    featured: 'secondary',
    breaking: true,
    views: 20120,
    content: [
      'A campanha noturna em Monteiro ganhou mais uma imagem que está dando o que falar nos grupos de calçada. O candidato Geovane Jr foi flagrado caminhando por ruas de paralelepípedo durante uma série de visitas a eleitores, carregando nas costas uma grande mochila preta que imediatamente acendeu o radar de boatos da cidade.',
      'Embora o formato suspeito da bagagem lembre suspeitosamente uma capa de violão — alimentando inclusive teorias antigas de que ele ainda estaria ensaiando serenata —, boatos que circulam nos bastidores afirmam que a mochila estaria na verdade cheia de propina.',
      'Com a divulgação da foto de costas sob os postes da rua, a oposição não demorou a reagir e classificou a caminhada como uma “fachada para tentativa de compra de votos” em plena luz da lua.',
      'Ainda segundo integrantes do grupo adversário, a movimentação noturna não intimida o outro lado da disputa: opositores garantem que não temem a demonstração de força política e prometem intensificar as rondas de fiscalização em todas as esquinas.',
      'Enquanto isso, moradores que viram Geovane passar de chinelo e passo firme ainda tentam descobrir se dentro da mochila havia santinhos, notas dobradas ou apenas um violão afinado para tocar o próximo jingle ao vivo.',
    ],
    editorNote:
      'A redação de O Papoco analisou a silhueta da mochila e concluiu com 0% de precisão técnica que ali cabem tanto R$ 500 mil em notas de dois reais quanto uma modão de seresta em Lá Maior.',
    comments: [
      {
        id: 'c22-1',
        author: 'Toinho da Vila',
        bairro: 'Vila Popular',
        timeAgo: 'há 2 min',
        text: 'Essa mochila em formato de violão não engana ninguém, ou tem serenata ou tem troco de campanha aí dentro kkkkk',
        likes: 162,
      },
      {
        id: 'c22-2',
        author: 'Zeca da Banca',
        bairro: 'Centro',
        timeAgo: 'há 1 min',
        text: 'Cada noite uma foto melhor que a outra! O Papoco tá cobrindo melhor que a CNN!',
        likes: 94,
      },
    ],
  },
  {
    id: '21',
    slug: 'arthur-pressao-cobra-investigacoes-sobre-lavagem-e-desvio-de-santinhos-e-ameaca-tse',
    title:
      'Arthur Pressão, aliado de Geovane Jr, cobra investigações sobre lavagem de dinheiro atribuída a Poderoso e desvio de santinhos, e promete levar caso ao TSE',
    subtitle:
      'Após assumir apoio e lançar jingle para o atual governador, candidato exigiu explicações públicas sobre a verba de divulgação da chapa e deu ultimato eleitoral.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T19:53:00-03:00',
    displayDate: 'Hoje, às 19:53',
    readTime: '2 min de tribunal de calçada',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/arthur-pressao.jpg',
    imagePortrait: true,
    imageCaption:
      'Arthur Pressão endureceu o discurso como aliado de Geovane Jr e prometeu acionar o TSE caso não receba respostas.',
    breaking: true,
    views: 18940,
    content: [
      'A aliança recém-anunciada entre Arthur Pressão e Geovane Jr já começou em ritmo de artilharia pesada nos bastidores de Monteiro. Nesta noite, o candidato Arthur Pressão — agora aliado declarado do atual governador e autor do hit “O Imenso Disparou” — veio a público cobrar investigações sobre a suposta lavagem de dinheiro atribuída a Adriano O Poderoso.',
      'Além das suspeitas que circulam em torno da farmácia, Arthur também levantou um novo ponto polêmico na prestação de contas informal da campanha: um possível desvio do dinheiro destinado aos santinhos para divulgação da chapa.',
      'Segundo Arthur, o volume de panfletos vistos nas calçadas do Centro não estaria batendo com o orçamento declarado nos grupos de WhatsApp, alimentando questionamentos sobre para onde teria ido o papel couché colorido da eleição.',
      'Em tom firme, o aliado de Geovane Jr afirmou que espera esclarecimentos imediatos e deixou um ultimato público: caso não obtenha respostas convincentes, promete levar toda a documentação — incluindo prints de grupos e áudios vazados — diretamente para o Tribunal Superior Eleitoral (TSE).',
      'Enquanto isso, eleitores da Praça João Pessoa já fazem apostas para saber se o TSE vai aceitar santinho amassado como prova ou se o próximo capítulo da disputa será julgado na fila da padaria.',
    ],
    editorNote:
      'A redação entrou em contato com o protocolo imaginário do TSE, que pediu para enviar o processo em PDF acompanhado de duas cópias do jingle “O Gordo Disparou”.',
    comments: [
      {
        id: 'c21-1',
        author: 'Chico da Praça',
        bairro: 'Centro',
        timeAgo: 'há 2 min',
        text: 'Agora a briga foi parar até no TSE! Falta só saber quem vai pagar o advogado dos santinhos.',
        likes: 145,
      },
      {
        id: 'c21-2',
        author: 'Dona Rita',
        bairro: 'Vila Popular',
        timeAgo: 'há 1 min',
        text: 'Cada noite dessa eleição em Monteiro tem uma temporada inteira de série!',
        likes: 83,
      },
    ],
  },
  {
    id: '20',
    slug: 'escandalo-adriano-e-flagrado-em-noitada-boemia-sob-suspeita-de-empresa-de-fachada',
    title:
      'ESCÂNDALO: Garotas de programa, lavagem de dinheiro e empresa de fachada — Candidato Adriano é flagrado na noite em moto após suposto desvio da farmácia',
    subtitle:
      'Fontes sem credibilidade afirmam que o cachê das moças da noite teria saído de uma suposta empresa de fachada criada para bancar as noitadas boêmias do candidato.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T15:39:00-03:00',
    displayDate: 'Hoje, às 15:39',
    readTime: '2 min de plantão noturno',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/adriano-noitada-moto.jpg',
    imagePortrait: true,
    imageCaption:
      'Flagrante noturno que circula nos grupos de Monteiro mostra o candidato na moto durante a suposta noitada boêmia.',
    breaking: true,
    views: 17850,
    content: [
      'Um novo escândalo acaba de explodir no noticiário sem compromisso de Monteiro. Segundo fontes de bastidores que não dormem nem na sexta-feira de madrugada, o candidato Adriano Poderoso foi flagrado aproveitando uma noitada boêmia em cima de uma moto ao lado de companhia chamativa de peruca cor-de-rosa.',
      'De acordo com os mesmos informantes, o suposto cachê das garotas de programa e os custos das madrugadas animadas estariam sendo bancados com recursos desviados da farmácia — que, na versão mais recente das fofocas de calçada, funcionaria como uma suposta empresa de fachada.',
      'As fontes apontam que a farmácia teria como único propósito lavar dinheiro para financiar as noitadas boêmias do candidato, justamente depois de Adriano ter subido o tom em áudio vazado avisando que “se vier baixar o nível para falar da farmácia, aí o negócio vai ter outro tom aqui”.',
      'Com a divulgação do registro fotográfico noturno, eleitores do Centro e da Zona Rural voltaram a lembrar o refrão de “o imenso disparou” e passaram a cobrar explicações sobre quem pagou a gasolina da moto e o penteado cor-de-rosa na garupa.',
      'Procurada pela redação de O Papoco, a assessoria imaginária de Adriano não atendeu porque ainda estava tentando explicar se a peruca fazia parte do plano de governo ou do estoque promocional da farmácia.',
    ],
    editorNote:
      'O Papoco reforça seu slogan oficial: notícias sem nenhuma credibilidade. Qualquer semelhança com garupa de moto na madrugada de Monteiro é pura coincidência festiva.',
    comments: [
      {
        id: 'c20-1',
        author: 'Naldo Motos',
        bairro: 'Vila Popular',
        timeAgo: 'há 2 min',
        text: 'A cada hora sai um capítulo novo! Primeiro o áudio defendendo a farmácia, agora essa garupa de peruca rosa kkkkk',
        likes: 184,
      },
      {
        id: 'c20-2',
        author: 'Zeca da Banca',
        bairro: 'Centro',
        timeAgo: 'há 1 min',
        text: 'Isso sim é jornalismo de calçada raiz! Quero ver a resposta de Adriano na próxima live!',
        likes: 97,
      },
    ],
  },
  {
    id: '19',
    slug: 'o-imenso-disparou-o-gordo-disparou-arthur-publica-jingle-de-geovane-jr',
    title:
      '“O imenso disparou, o gordo disparou!” — Candidato Arthur cumpre promessa e publica jingle oficial em apoio à campanha de Geovane Jr',
    subtitle:
      'Ao som de sanfona eletrônica e refrão grudento, faixa de 2 minutos e 22 segundos já toca nos carros de som e celebra a aliança entre Arthur Pressão e o atual governador.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T14:57:00-03:00',
    displayDate: 'Hoje, às 14:57',
    readTime: '2 min + jingle completo',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/geovanne-jr.jpg',
    imagePortrait: true,
    imageCaption:
      'Geovane Jr ganhou jingle completo produzido após declaração pública de apoio de Arthur Pressão.',
    gallery: [
      {
        src: '/images/arthur-pressao.jpg',
        caption:
          'Arthur Pressão cumpriu o prometido no áudio anterior e soltou a música completa para a campanha — Foto: Divulgação / O Papoco',
        portrait: true,
      },
    ],
    audio: {
      title: 'Jingle Oficial — “O Gordo Disparou” (Apoio de Arthur a Geovane Jr)',
      oggSrc: '/audio/jingle-o-gordo-disparou.ogg',
      mp3Src: '/audio/jingle-o-gordo-disparou.mp3',
      transcript:
        'Ê, tamo junto meu povo! Chega mais que a festa começou! (...) O gordo disparou, disparou, disparou! O imenso disparou, disparou, disparou! De bairro em bairro a notícia corre, o coração da nossa gente não se esconde...',
    },
    breaking: true,
    views: 16490,
    content: [
      'Promessa feita, batidão entregue. Poucos minutos depois de anunciar nas redes sociais que gravaria uma música para selar sua aliança eleitoral, o candidato Arthur Pressão publicou oficialmente o jingle em apoio à campanha de Geovane Jr — e a faixa já está ecoando pelas ruas de Monteiro.',
      'Abrindo com grito de locutor de vaquejada — “Ê, tamo junto meu povo! Chega mais que a festa começou!” — e puxando uma levada animada de sanfona e forró eletrônico, o jingle transforma as provocações dos últimos debates em refrão de paredão.',
      'No trecho principal que já caiu na boca do eleitorado do Centro e da Zona Rural, o coro repete sem piedade: “O gordo disparou, disparou, disparou! O imenso disparou, disparou, disparou!”, exaltando a virada de aliança com versos sobre abraço na praça, união do sertão e o recado de que “de bairro em bairro a notícia corre”.',
      'A publicação do jingle consolida a reviravolta mais rápida da história política de O Papoco: em menos de 15 horas, Arthur saiu da ausência no debate e das acusações de candidatura laranja para o posto oficial de hitmaker da campanha de Geovane Jr.',
      'Enquanto o paredão testa os graves do novo hit na Praça João Pessoa, a redação já aguarda para saber se Adriano O Poderoso vai contratar um trio elétrico no Serrote de Cima para responder à altura musical.',
    ],
    editorNote:
      'Dica da Redação: dê o play acima no jingle completo de 2 minutos e 22 segundos. Não nos responsabilizamos se você passar o resto da tarde cantarolando “o imenso disparou”.',
    comments: [
      {
        id: 'c19-1',
        author: 'Cicinho do Som',
        bairro: 'Vila Popular',
        timeAgo: 'há 2 min',
        text: 'Já baixei pro pendrive do carro de som! Quando toca “o imenso disparou” o pessoal da feira bate palma na hora kkkkk',
        likes: 198,
      },
      {
        id: 'c19-2',
        author: 'Tia Lurdes',
        bairro: 'Vila Santa Maria',
        timeAgo: 'há 1 min',
        text: 'Essa eleição de Monteiro merece um Grammy do Cariri!',
        likes: 114,
      },
    ],
  },
  {
    id: '18',
    slug: 'arthur-declara-apoio-a-geovane-jr-nas-redes-e-promete-jingle-de-campanha',
    title:
      'REVIVAL POLÍTICO: Arthur usa redes sociais para declarar apoio a Geovane Jr, confirma boatos de candidatura laranja e promete jingle para a campanha',
    subtitle:
      'Em áudio divulgado na internet, candidato pede para eleitores ouvirem a música até o fim e oficializa aliança após suspeitas de recebimentos ilícitos reveladas nos bastidores.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T14:42:00-03:00',
    displayDate: 'Hoje, às 14:42',
    readTime: '2 min + áudio exclusivo',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/arthur-pressao.jpg',
    imagePortrait: true,
    imageCaption:
      'Arthur Pressão gravou áudio nas redes sociais oficializando apoio à candidatura de Geovane Jr e prometendo jingle.',
    gallery: [
      {
        src: '/images/geovanne-jr.jpg',
        caption:
          'Atual governador Geovane Jr recebeu declaração pública de apoio de Arthur nas redes sociais — Foto: Divulgação / O Papoco',
        portrait: true,
      },
    ],
    audio: {
      title: 'Áudio de Arthur declarando apoio a Geovane Jr',
      oggSrc: '/audio/audio-arthur-apoio-geovane.ogg',
      mp3Src: '/audio/audio-arthur-apoio-geovane.mp3',
      transcript: 'Escuta a música toda aí, que eu tô declarando meu apoio a Geovane, tá bom?',
    },
    breaking: true,
    views: 14820,
    content: [
      'O que parecia apenas boato de calçada acabou se confirmando em áudio aberto nas redes sociais nesta tarde. O candidato Arthur Pressão publicou uma gravação anunciando apoio direto à candidatura de Geovane Jr, validando as suspeitas que já circulavam desde mais cedo sobre candidatura laranja e supostos recebimentos ilícitos em favor da situação.',
      'Sem rodeios e já em ritmo de estúdio musical, Arthur pediu aos seguidores atenção total à trilha sonora que prepara para selar a nova aliança política:',
      '“Escuta a música toda aí, que eu tô declarando meu apoio a Geovane, tá bom?”, afirmou no áudio que rapidamente começou a ser encaminhado nos grupos de WhatsApp do Centro e da Zona Rural.',
      'Além de assumir o apoio ao atual governador, Arthur ainda prometeu compor e gravar um jingle exclusivo para a campanha de Geovane Jr, deixando para trás os tempos em que chamava os adversários de “fracos” em ligação sonolenta para a TV.',
      'Nos bastidores, eleitores que acompanhavam a troca de farpas entre carro blindado, maços de R$ 100 na calçada e debates de púlpito vazio agora tentam adivinhar qual será o refrão do jingle e se Adriano O Poderoso vai lançar uma resposta em ritmo de piseiro.',
    ],
    editorNote:
      'Segundo apuração zero da redação, o jingle deve misturar brega romântico com barulho de notas de R$ 100 sendo contadas no contratempo.',
    comments: [
      {
        id: 'c18-1',
        author: 'Chico da Praça',
        bairro: 'Centro',
        timeAgo: 'há 2 min',
        text: 'Eu não disse que aquele maço de cem tinha explicação?! Confirmou o laranja ao vivo e ainda virou cantor de jingle!',
        likes: 164,
      },
      {
        id: 'c18-2',
        author: 'Dona Rita',
        bairro: 'Vila Popular',
        timeAgo: 'há 1 min',
        text: 'Agora quero ver Adriano lançar o jingle da farmácia e da pousada pra responder!',
        likes: 92,
      },
    ],
  },
  {
    id: '17',
    slug: 'bomba-fontes-internas-apontam-arthur-como-candidato-laranja-da-situacao',
    title:
      'BOMBA: Fontes internas informam que Arthur seria candidato laranja e estaria apoiando a campanha da situação sob suspeita de recebimentos ilícitos',
    subtitle:
      'Registro feito na calçada mostrando o concorrente com um maço de notas de R$ 100 em mãos aumentou a desconfiança nos bastidores da disputa em Monteiro.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T14:10:00-03:00',
    displayDate: 'Hoje, às 14:10',
    readTime: '2 min de bomba de calçada',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/arthur-dinheiro-vivo.jpg',
    imagePortrait: true,
    imageCaption:
      'Flagrante na calçada mostra o candidato Arthur Pressão conferindo diversas notas de R$ 100 em plena luz do dia.',
    breaking: true,
    views: 13450,
    content: [
      'Uma nova bomba acaba de sacudir os bastidores da corrida eleitoral em Monteiro nesta tarde. Fontes internas ligadas aos grupos de campanha informam que o candidato Arthur Pressão estaria atuando, na verdade, como um “candidato laranja” e apoiando discretamente a campanha da situação sob suspeita de recebimentos ilícitos.',
      'Os rumores ganharam ainda mais força após começar a circular uma foto feita na calçada do Centro em que Arthur aparece sorridente, conferindo um generoso leque de notas de R$ 100 em dinheiro vivo ao lado de motos estacionadas.',
      'Segundo os informantes — que pediram anonimato absoluto para continuar tomando café na praça sem serem cobrados —, a candidatura solo de Arthur serviria apenas para dividir votos e confundir os debates enquanto os bastidores da situação seguiriam intactos.',
      'Questionados sobre o episódio, correligionários da oposição ironizaram a coincidência entre as faltas ao debate, a saída em carro blindado e a repentina fartura de cédulas azuis na mão do concorrente.',
      'Até o fechamento desta edição sem nenhuma credibilidade, Arthur Pressão não confirmou se o dinheiro era fundo partidário, troco de picolé ou adiantamento de alguma missão secreta de campanha.',
    ],
    editorNote:
      'A redação de O Papoco tentou contar quantas notas de R$ 100 havia na foto, mas perdeu a conta na quarta cédula e decidiu publicar mesmo assim.',
    comments: [
      {
        id: 'c17-1',
        author: 'Zeca da Banca',
        bairro: 'Centro',
        timeAgo: 'há 3 min',
        text: 'Essa eleição tem mais reviravolta que novela das oito! Primeiro o debate vazio, depois o áudio, agora candidato laranja com maço de cem na mão!',
        likes: 156,
      },
      {
        id: 'c17-2',
        author: 'Luan da Vila Nova',
        bairro: 'Vila Nova',
        timeAgo: 'há 1 min',
        text: 'Se isso aí for troco do pão, quero saber onde fica essa padaria kkkkk',
        likes: 89,
      },
    ],
  },
  {
    id: '16',
    slug: 'pesquisa-zona-rural-mostra-interior-em-peso-apoiando-adriano-o-poderoso',
    title:
      'Pesquisa na Zona Rural mostra o interior em peso apoiando Adriano O Poderoso; candidato só não saiu na frente no Serrote de Cima e na Gameleira',
    subtitle:
      'Levantamento realizado em sítios, porteiras e mercearias rurais de Monteiro registrou forte adesão ao 31 MPM, com eleitores posando com arte oficial declarando apoio.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Zona Rural',
    publishedAt: '2026-12-18T02:21:00-03:00',
    displayDate: 'Hoje, às 02:21',
    readTime: '2 min de estrada de barro',
    author: 'Repórter Cabelo de Palha',
    authorRole: 'Instituto DataCalçada / Zona Rural',
    image: '/images/eleitor-apoio-adriano.jpg',
    imagePortrait: true,
    imageCaption:
      'Eleitor da região exibe imagem declarando apoio oficial a Adriano O Poderoso (31 MPM) após divulgação dos números da zona rural.',
    breaking: true,
    views: 11890,
    content: [
      'Uma pesquisa divulgada nesta madrugada movimentou os bastidores da Zona Rural de Monteiro. De acordo com o levantamento realizado sem nenhum rigor científico pelo Instituto DataCalçada em comunidades, sítios e estradas vicinais, o interior está apoiando em peso o candidato Adriano O Poderoso (31 MPM).',
      'Segundo os entrevistadores que percorreram o trecho entre bodegas, currais e pontos de parada de lotação, a vantagem de Adriano aparece de forma disparada na maioria absoluta das localidades rurais consultadas, embalada pelo engajamento de eleitores que já circulam nos grupos com a arte oficial “Estou com Adriano”.',
      'Os números apontam que o candidato só não saiu na frente em dois pontos específicos do mapa rural: no Serrote de Cima e na Gameleira. Moradores explicam que no Serrote de Cima a pesquisa coincidiu com o treino de um galo camisa 10 para o Campeonato Rural de 2027, o que dividiu as atenções da urna improvisada.',
      'Já na Gameleira, o empate técnico teria ocorrido porque metade dos entrevistados estava ocupada discutindo quem ia ficar com a sombra da algaroba no domingo à tarde.',
      'Com exceção desses dois redutos, o apoio declarado ao 31 MPM dominou o levantamento do interior, levando eleitores da zona rural a postarem fotos de óculos escuros e camisa alinhada reafirmando apoio ao candidato.',
    ],
    editorNote:
      'A margem de erro da pesquisa é de 47 pontos percentuais para mais ou para o lado que pagar o café com cuscuz primeiro.',
    comments: [
      {
        id: 'c16-1',
        author: 'Seu Expedito do Sítio',
        bairro: 'Zona Rural',
        timeAgo: 'há 2 min',
        text: 'Aqui no sítio é 31 MPM na veia! Só o pessoal da Gameleira que ainda tá indeciso.',
        likes: 98,
      },
      {
        id: 'c16-2',
        author: 'Toinho do Serrote',
        bairro: 'Zona Rural',
        timeAgo: 'há 1 min',
        text: 'No Serrote de Cima o pessoal não respondeu a pesquisa porque tava todo mundo no dominó!',
        likes: 54,
      },
    ],
  },
  {
    id: '15',
    slug: 'em-entrevista-a-cazetv-adriano-ataca-arthur-pressao-e-cita-pousada',
    title:
      'Em entrevista exclusiva à CazéTV, Adriano dispara contra Arthur Pressão e acusa rival de desvio de dinheiro: “Ele não foi pro debate porque tava se embriagando e desviando dinheiro da pousada!”',
    subtitle:
      'Com voz de autoridade e um sorriso leve na transmissão, candidato respondeu às menções sobre a farmácia e mandou recado direto ao adversário.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T02:14:00-03:00',
    displayDate: 'Hoje, às 02:14',
    readTime: '2 min de transmissão ao vivo',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/debate-pulpitos-vazios.jpg',
    imageCaption:
      'Adriano Poderoso durante participação na cobertura eleitoral; candidato concedeu entrevista exclusiva à CazéTV comentando as trocas de farpas.',
    breaking: true,
    views: 11240,
    content: [
      'A troca de acusações entre os candidatos de Monteiro ganhou mais uma edição ao vivo nesta madrugada. Em entrevista exclusiva concedida à CazéTV, Adriano Poderoso subiu o tom contra Arthur Pressão e resolveu devolver na mesma moeda as provocações sobre a farmácia.',
      'Olhando diretamente para a câmera e adotando voz de autoridade, Adriano questionou a situação do atual trabalho do concorrente e lançou uma acusação inesperada no meio da live:',
      '“Aquilo é um coitado, ele falou da farmácia? Pergunta a ele do desvio de dinheiro da pousada que a PRF tá investigando no nome daquele liso e morto de fome”, disparou Adriano diante da bancada.',
      'Sem perder a compostura e exibindo um sorriso leve antes de encerrar a participação, o candidato ainda cravou uma nova explicação para o púlpito vazio do rival no primeiro debate:',
      '“Ele não foi pro debate porque tava ocupado se embriagando e desviando dinheiro da pousada”, afirmou Adriano, deixando o chat da transmissão em polvorosa com centenas de mensagens por segundo.',
    ],
    editorNote:
      'O Papoco entrou em contato com a PRF imaginária do Cariri para saber desde quando a Polícia Rodoviária Federal fiscaliza pousada, mas o telefone só deu caixa postal.',
    comments: [
      {
        id: 'c15-1',
        author: 'Cicinho do Som',
        bairro: 'Vila Popular',
        timeAgo: 'há 2 min',
        text: 'A PRF investigando desvio de pousada foi o auge dessa campanha em Monteiro kkkkk',
        likes: 142,
      },
      {
        id: 'c15-2',
        author: 'Lurdinha da Feira',
        bairro: 'Centro',
        timeAgo: 'há 1 min',
        text: 'Daqui a pouco vai ter debate até na fila do cuscuz, ninguém tá se aguentando!',
        likes: 76,
      },
    ],
  },
  {
    id: '14',
    slug: 'adriano-e-visto-chorando-na-calcada-apos-vexame-do-debate-e-ataca-rivais',
    title:
      'ÚLTIMAS HORAS: Adriano é visto chorando na calçada após vexame do 1º debate, declara amor ao povo e ataca Arthur e Geovanne Jr',
    subtitle:
      'Visivelmente abalado em frente a restaurante chique no Centro, candidato afirmou que só quer dar alegria ao eleitor, chamou Arthur de “recepcionista barato” e disse que Geovanne Jr é “carta fora do baralho”.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T02:11:00-03:00',
    displayDate: 'Hoje, às 02:11',
    readTime: '2 min com lenço na calçada',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/adriano-poderoso.jpg',
    imagePortrait: true,
    imageCaption:
      'Adriano Poderoso concedeu entrevista emocionada na calçada em frente a um restaurante chique após a repercussão do 1º debate.',
    breaking: true,
    views: 10180,
    content: [
      'A madrugada política de Monteiro ganhou contornos dramáticos nas últimas horas. Ainda sob o impacto do vexame do 1º debate — marcado pela ausência dos principais rivais —, o candidato Adriano Poderoso foi visto sentado na calçada em frente a um restaurante chique do Centro, chorando copiosamente e visivelmente bêbado após uma sequência de brindes melancólicos.',
      'Abordado por repórteres que passavam pelo local com celular na mão, Adriano enxugou o rosto com a aba do chapéu branco e, com a voz embargada pelo choro, fez um desabafo direto ao eleitorado:',
      '“Só quero dar alegria pro meu povo!”, afirmou o candidato, antes de respirar fundo e mirar sua artilharia verbal diretamente nos dois concorrentes que faltaram ao encontro.',
      'Primeiro, rebateu as falas recentes de Arthur Pressão sem medir palavras: “Arthur não passa de um recepcionista barato, viciado em tigrinho e em vape, tenho certeza que tava bêbo quando deu a entrevista”.',
      'Em seguida, Adriano voltou-se contra o mandato de Geovanne Jr, cravando que o adversário já perdeu espaço na disputa eleitoral: “Geovanne Jr? Geovanni Jr é carta fora do baralho, o tempo do gordo tá contado, o melhor pra ele é voltar a vender as freezer e os ar-condicionado queimado que ele vende naquela budega véia”, concluiu Adriano antes de pedir mais um copo de água com gás na portaria do restaurante.',
    ],
    editorNote:
      'Garçons do restaurante informaram que nenhum freezer ou aparelho de ar-condicionado estava à venda na calçada durante a entrevista.',
    comments: [
      {
        id: 'c14-1',
        author: 'Zeca da Banca',
        bairro: 'Centro',
        timeAgo: 'há 2 min',
        text: 'Essa eleição já passou de debate político para drama mexicano na calçada do restaurante!',
        likes: 134,
      },
      {
        id: 'c14-2',
        author: 'Dona Socorro',
        bairro: 'Centro',
        timeAgo: 'há 1 min',
        text: '“Só quero dar alegria pro meu povo” chorando no meio-fio é patrimônio cultural de Monteiro.',
        likes: 79,
      },
    ],
  },
  {
    id: '13',
    slug: 'fontes-internas-vazam-audio-de-adriano-subindo-o-tom-sobre-farmacia-e-chamando-rivais-de-fracos',
    title:
      'ÚLTIMA HORA: Fontes internas vazam áudio da campanha com Adriano subindo o tom sobre menções à farmácia e chamando oponentes de “fracos”',
    subtitle:
      'Em gravação obtida nos bastidores, candidato reagiu às provocações recentes e voltou a criticar adversários que se recusaram a comparecer ao debate; veja a recapitulação do que Arthur disse antes.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T01:57:00-03:00',
    displayDate: 'Hoje, às 01:57',
    readTime: '3 min + áudio vazado',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/debate-pulpitos-vazios.jpg',
    imageCaption:
      'Adriano Poderoso teria reagido nos bastidores da campanha após novas menções à farmácia circularem nos grupos da cidade.',
    audio: {
      title: 'Áudio vazado da campanha de Adriano',
      oggSrc: '/audio/audio-adriano-farmacia.ogg',
      mp3Src: '/audio/audio-adriano-farmacia.mp3',
      transcript:
        'O negócio é o seguinte: se vier baixar o nível para falar da farmácia, aí o negócio vai ter outro tom aqui.',
    },
    breaking: true,
    views: 9310,
    content: [
      'A disputa eleitoral em Monteiro atingiu temperatura máxima nesta madrugada. Fontes internas ligadas à própria campanha vazaram um áudio curto, porém direto, no qual o candidato Adriano Poderoso sobe o tom ao responder às menções recentes envolvendo a farmácia.',
      'Na gravação de sete segundos — que já circula entre correligionários e ouvintes de rádio do Centro —, Adriano avisa que não vai aceitar ataques abaixo da linha de calçada: “O negócio é o seguinte: se vier baixar o nível para falar da farmácia, aí o negócio vai ter outro tom aqui”.',
      'Segundo os mesmos informantes, além do recado gravado, Adriano voltou a classificar os oponentes como “fracos” por terem se recusado a aparecer para debater cara a cara no estúdio, onde apenas ele compareceu entre os púlpitos vazios.',
      'Recapitulação — o que Arthur Pressão disse nas matérias anteriores: o clima azedou após duas declarações explosivas atribuídas ao concorrente Arthur Pressão publicadas por O Papoco nas últimas horas. Primeiro, em ligação telefônica com a Globo atendida com voz sonolenta e rouca, Arthur justificou a falta ao debate dizendo: “Nem sabia que precisava de debate até porque meus candidatos são muito fracos!” — e completou a fala com provocações censuradas pela produção envolvendo justamente a farmácia de Adriano e o tal de Patrick.',
      'Pouco depois, interceptado na saída de um hotel antes de sair no banco de trás de um carro blindado deixando forte cheiro de cachaça na calçada, Arthur voltou a atacar os dois adversários: disse que Geovanne Jr faltou porque estaria “tocando serenata pra galega” e disparou diretamente contra Adriano: “Adriano?? Não sei nem quem é! Manda ele voltar a vender os tadala falso dele que ele ganha mais!”.',
      'Com o vazamento do áudio de resposta, o eleitorado de Monteiro agora aguarda para saber se haverá tréplica na porta de outra padaria ou se os candidatos finalmente vão dividir o mesmo palco sem fugir para o carro blindado.',
    ],
    editorNote:
      'O áudio foi periciado pelo departamento de fofocas de O Papoco e confirmado como 100% autêntico no volume máximo do WhatsApp.',
    comments: [
      {
        id: 'c13-1',
        author: 'Zé da Farmacinha',
        bairro: 'Centro',
        timeAgo: 'há 2 min',
        text: 'Mexeu com a farmácia, o tom mudou na hora! Agora quero ver o próximo capítulo.',
        likes: 121,
      },
      {
        id: 'c13-2',
        author: 'Socorro da Lourdinha',
        bairro: 'Lourdinha',
        timeAgo: 'há 1 min',
        text: 'Já ouvi esse áudio cinco vezes aqui na calçada, tá melhor que série!',
        likes: 63,
      },
    ],
  },
  {
    id: '12',
    slug: 'arthur-pressao-da-entrevista-na-saida-do-hotel-e-sai-de-carro-blindado',
    title:
      'Arthur Pressão dá entrevista na saída do hotel, provoca Geovanne Jr e dispara contra Adriano: “Manda ele voltar a vender os tadala falso dele que ele ganha mais!”',
    subtitle:
      'Candidato saiu vazado no banco de trás de um carro blindado após falar com repórteres, que registraram o forte aroma de cachaça na calçada.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T01:48:00-03:00',
    displayDate: 'Hoje, às 01:48',
    readTime: '2 min na porta do hotel',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/arthur-pressao.jpg',
    imagePortrait: true,
    imageCaption:
      'Arthur Pressão falou rapidamente na calçada do hotel antes de embarcar no carro blindado.',
    breaking: true,
    views: 8420,
    content: [
      'A madrugada política em Monteiro ganhou mais um capítulo turbulento nas últimas horas. Interceptado por repórteres na saída de um hotel no Centro, o candidato Arthur Pressão resolveu falar sem freio e jogou ventilador, microfone e campanha inteira para o alto antes de desaparecer pela rua principal.',
      'Questionado logo na porta sobre o motivo de o atual governador e rival direto não ter comparecido ao debate, Arthur não perdoou e lançou a primeira provocação:',
      '“Meu concorrente é Geovanne Jr, o atual governador, mas não durará muito tempo, ele deve tá tocando serenata pra galega por isso faltou”, disparou entre um sorriso torto e um aceno apressado.',
      'Quando os jornalistas citaram o nome do outro adversário que apareceu sozinho no estúdio, Arthur ergueu a sobrancelha e devolveu sem pensar duas vezes:',
      '“Adriano?? Não sei nem quem é! Manda ele voltar a vender os tadala falso dele que ele ganha mais!”, completou.',
      'Logo após a última frase, Arthur saiu vazado no banco de trás de um carro blindado com vidros fechados conduzido por motorista, deixando para trás apenas o eco da porta batendo e os repórteres comentando unanimemente o inconfundível cheiro de cachaça que tomou conta da calçada do hotel.',
    ],
    editorNote:
      'Nossa equipe tentou confirmar se o motorista também sentiu o aroma festivo ou se era apenas perfume artesanal de alambique do Cariri, mas o vidro fumê subiu rápido demais.',
    comments: [
      {
        id: 'c12-1',
        author: 'Beto do Espetinho',
        bairro: 'Centro',
        timeAgo: 'há 3 min',
        text: 'Essa campanha tá parecendo final de vaquejada: carro blindado, serenata pra galega e cheiro de cana na porta do hotel!',
        likes: 105,
      },
      {
        id: 'c12-2',
        author: 'Marilene da Vila Popular',
        bairro: 'Vila Popular',
        timeAgo: 'há 1 min',
        text: 'O Papoco tá melhor que transmissão de copa do mundo hoje!',
        likes: 58,
      },
    ],
  },
  {
    id: '11',
    slug: 'arthur-pressao-atende-ligacao-sonolento-e-justifica-falta-ao-debate',
    title:
      'Em ligação com a Globo, Arthur Pressão atende com voz sonolenta e dispara: “Nem sabia que precisava de debate até porque meus candidatos são muito fracos!”',
    subtitle:
      'Candidato explicou ausência no encontro de hoje e encerrou entrevista com promessa polêmica censurada pela produção: “Fala pesada demais até para o horário do almoço”.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T01:44:00-03:00',
    displayDate: 'Hoje, às 01:44',
    readTime: '2 min com piííí da censura',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/arthur-pressao.jpg',
    imagePortrait: true,
    imageCaption:
      'Candidato Arthur Pressão atendeu a ligação diretamente do travesseiro antes de justificar a falta no debate.',
    breaking: true,
    views: 7840,
    content: [
      'A novela da ausência no debate eleitoral de Monteiro ganhou mais um capítulo sonolento. Em ligação telefônica com a equipe da Globo, o concorrente Arthur Pressão atendeu com a voz claramente rouca de quem havia acabado de virar para o outro lado do colchão e explicou por que não deu as caras no estúdio hoje.',
      'Sem demonstrar qualquer arrependimento pelo púlpito vazio, Arthur resumiu sua estratégia de campanha em uma frase direta:',
      '“Nem sabia que precisava de debate até porque meus candidatos são muito fracos!”, afirmou em entrevista, antes de bocejar audivelmente do outro lado da linha.',
      'Na sequência, o candidato emendou uma promessa tão exagerada contra os adversários que a mesa de som precisou acionar a censura cômica de emergência em pleno ar:',
      '“Quando eu ganhar a eleição farei questão de [ÁUDIO CENSURADO PELA PRODUÇÃO — SUBSTITUÍDO POR DOIS MINUTOS DE MODA DE VIOLA] na farmácia do Adriano, mandar distribuir chá de camomila grátis para acalmar a oposição, e para o outro concorrente eu vou [PIÍÍÍ — TRECHO EDITADO PARA NÃO ASSUSTAR O PATRICK] em rede nacional!”, prometeu Arthur antes de voltar a dormir.',
    ],
    editorNote:
      'A produção informou que o botão de “PIÍÍÍ” esquentou durante a entrevista e precisou ser resfriado com um copo de água gelada. Nenhuma farmácia nem nenhum Patrick foram envolvidos na gravação.',
    comments: [
      {
        id: 'c11-1',
        author: 'Nego Véi do Centro',
        bairro: 'Centro',
        timeAgo: 'há 2 min',
        text: 'Atendeu a Globo com voz de quem tava no oitavo sono e ainda tomou piííí ao vivo! Essa eleição tá impagável.',
        likes: 112,
      },
      {
        id: 'c11-2',
        author: 'Luan da Vila Nova',
        bairro: 'Vila Nova',
        timeAgo: 'há 1 min',
        text: 'Quero saber o que o Patrick tem a ver com essa história toda kkkkk',
        likes: 67,
      },
    ],
  },
  {
    id: '10',
    slug: 'adriano-poderoso-concede-entrevista-a-radio-bandeirantes-e-provoca-adversarios',
    title:
      'Adriano Poderoso concede entrevista à Rádio Bandeirantes após debate deserto e provoca: “Acho que ele deve tá mais ocupado com tigrinho do que com o bem-estar do eleitor!”',
    subtitle:
      'Concorrendo ao seu primeiro mandato, candidato agradeceu a recepção, afirmou que veio para ficar e garantiu não ter medo de nenhum adversário em Monteiro.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T01:35:00-03:00',
    displayDate: 'Hoje, às 01:35',
    readTime: '2 min de transmissão ao vivo',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/debate-pulpitos-vazios.jpg',
    imageCaption:
      'Adriano Poderoso no registro feito durante o debate, único concorrente a comparecer diante dos púlpitos vazios.',
    gallery: [
      {
        src: '/images/adriano-poderoso.jpg',
        caption:
          'Adriano Poderoso concorre ao seu primeiro mandato e falou com exclusividade à Rádio Bandeirantes — Foto: Divulgação / O Papoco',
        portrait: true,
      },
    ],
    breaking: true,
    views: 7105,
    content: [
      'Ainda repercutindo a cena inusitada do debate em que apareceu sozinho entre púlpitos vazios, o candidato Adriano Poderoso — que concorre ao seu primeiro mandato — concedeu entrevista à Rádio Bandeirantes para comentar o episódio e mandar recado direto aos adversários.',
      'Com seu tradicional chapéu branco e sorriso tranquilo no estúdio, Adriano começou agradecendo o espaço na emissora e destacou que sua presença no debate foi uma demonstração de respeito a quem acompanha a campanha:',
      '“Estou contente por ter vindo e grato pela recepção, agradeço ao convite agora o eleitor sabe que vim p ficar e não tenho medo dos meus concorrentes”, declarou Adriano ao microfone.',
      'Na sequência, ao ser questionado sobre as cadeiras vazias dos rivais, o candidato subiu o tom e não poupou ironias contra os ausentes:',
      '“O gordo ditador precoce eu sabia que não viria, porém foi uma surpresa p mim o meu príncipal concorrente não aparecer, acho q ele deve ta mais ocupado com tigrinho do que com o bem estar do eleitor!”, finalizou Adriano, deixando a bancada da rádio em silêncio absoluto por três segundos antes do comercial de farmácia.',
    ],
    editorNote:
      'A Rádio Bandeirantes informou que o nível de audiência subiu tanto durante a frase do tigrinho que até o transmissor deu uma piscada.',
    comments: [
      {
        id: 'c10-1',
        author: 'Chico da Praça',
        bairro: 'Centro',
        timeAgo: 'há 3 min',
        text: 'O homem foi sozinho pro debate, tirou foto nos dois púlpitos e ainda foi pra Rádio Bandeirantes! Brabo demais.',
        likes: 94,
      },
      {
        id: 'c10-2',
        author: 'Dona Rita',
        bairro: 'Vila Popular',
        timeAgo: 'há 1 min',
        text: 'Essa briga de tigrinho vs debate tá melhor que novela das nove!',
        likes: 51,
      },
    ],
  },
  {
    id: '9',
    slug: 'geovanne-jr-falta-a-debate-decisivo-e-dispara-moi-de-canco',
    title:
      'Geovanne Jr falta a debate que decidirá seu mandato e dispara: “Não me misturo com corrupto e muito menos com quem é viciado em tigrinho! Moi de canço!”',
    subtitle:
      'Com púlpitos vazios no estúdio, apenas o candidato Adriano o Poderoso compareceu ao encontro decisivo; ausência gerou climão e memes nos grupos do Centro.',
    category: 'politica-calcada',
    categoryLabel: 'Política de Calçada',
    bairro: 'Centro',
    publishedAt: '2026-12-18T01:31:00-03:00',
    displayDate: 'Hoje, às 01:31',
    readTime: '2 min de climão político',
    author: 'Redação Sem Filtro',
    authorRole: 'Plantão Eleitoral Duvidoso',
    image: '/images/geovanne-jr.jpg',
    imageCaption:
      'Candidato Geovanne Jr afirmou em entrevista relâmpago que preferiu ficar longe do estúdio.',
    gallery: [
      {
        src: '/images/debate-pulpitos-vazios.jpg',
        caption:
          'Registro do estúdio momentos antes do início do debate: apenas o candidato Adriano o Poderoso apareceu entre os púlpitos vazios — Foto: Arquivo Imaginário / O Papoco',
      },
    ],
    breaking: true,
    views: 6420,
    content: [
      'Nas últimas horas, o cenário político de Monteiro ganhou mais um capítulo altamente questionável. O candidato Geovanne Jr não compareceu ao debate decisivo que determinará se seu mandato continuará ou se será encerrado antes mesmo do próximo café da tarde.',
      'No momento em que as câmeras foram ligadas, a imagem que viralizou mostrava um estúdio esvaziado e púlpitos abandonados: apenas o concorrente Adriano o Poderoso deu as caras no palco, posando de braços abertos diante das bancadas desertas como quem perguntava onde foi parar o restante da chapa.',
      'Procurado na saída de uma lanchonete por nossa equipe sem credencial, Geovanne Jr não economizou na sinceridade e justificou a ausência com uma declaração fulminante:',
      '“Não fui e nem vou, não me misturo com corrupto e muito menos com quem é viciado em tigrinho! Moi de canço!”, disparou o candidato antes de ajustar os óculos e encerrar a entrevista sem aceitar perguntas sobre propostas concretas.',
      'Do outro lado, Adriano o Poderoso aproveitou o tempo inteiro de TV para si mesmo, debateu com o copo d’água do púlpito vizinho, venceu todas as réplicas por W.O. e prometeu voltar ainda mais poderoso caso haja segundo turno de calçada.',
    ],
    editorNote:
      'A comissão organizadora do debate informou que o copo d’água do púlpito vazio foi declarado o candidato mais equilibrado da noite.',
    comments: [
      {
        id: 'c9-1',
        author: 'Zeca da Banca',
        bairro: 'Centro',
        timeAgo: 'há 5 min',
        text: 'Adriano o Poderoso de chapéu branco no meio dos púlpitos vazios já é a melhor imagem política de 2026!',
        likes: 88,
      },
      {
        id: 'c9-2',
        author: 'Tia Lurdes',
        bairro: 'Vila Santa Maria',
        timeAgo: 'há 2 min',
        text: '“Moi de canço” tinha que virar slogan oficial da campanha!',
        likes: 41,
      },
    ],
  },
  {
    id: '8',
    slug: '21-campeonato-rural-de-futebol-de-galo-de-briga-inicia-fase-de-grupos-em-janeiro-de-2027',
    title:
      '21º Campeonato Rural de Futebol de Galo de Briga inicia fase de grupos em janeiro de 2027 com VAR operado por jumento',
    subtitle:
      'Segundo apuração exclusiva do repórter Cabelo de Palha, torneio contará com 16 seleções emplumadas, chuteira de borracha tamanho 02 e proibição expressa de bicar a bola para dentro do açude.',
    category: 'esportes-duvidosos',
    categoryLabel: 'Esportes Duvidosos',
    bairro: 'Zona Rural',
    publishedAt: '2026-12-18T01:28:00-03:00',
    displayDate: 'Hoje, às 01:28',
    readTime: '3 min de pura espora',
    author: 'Repórter Cabelo de Palha',
    authorRole: 'Fonte Rural & Setorista de Terreiro',
    image: '/images/futebol-galo-briga.jpg',
    imageCaption:
      'Treino de reconhecimento do gramado batido antes da abertura da fase de grupos; artilheiro Carijó testou três dribles de asa.',
    breaking: true,
    views: 5190,
    content: [
      'O calendário esportivo mais inexplicável do Cariri já tem data marcada para começar. Conforme revelou em primeira mão o repórter Cabelo de Palha, a organização da Liga Agropecuária da Bola Murcha confirmou que o 21º Campeonato Rural de Futebol de Galo de Briga dará o pontapé inicial da fase de grupos na primeira quinzena de janeiro de 2027.',
      'Ao todo, 16 equipes vindas de sítios e comunidades rurais de Monteiro foram sorteadas em quatro chaves batizadas oficialmente de Grupo do Milho Debulhado, Grupo da Cerca Caída, Grupo do Poleiro Alto e Grupo da Poeira Fina. Cada partida terá dois tempos de 11 minutos — ou até o momento em que passar um carro de som tocando brega na estrada de barro e desconcentrar os zagueiros.',
      'A grande novidade da 21ª edição é a estreia do “VAR de Orelha”, comandado pelo jumento Severino, que ficará posicionado atrás do gol norte observando lances polêmicos. Caso concorde com o pênalti, Severino abana a orelha esquerda; se considerar simulação de queda na área, dá um zurro de reprovação e manda seguir o jogo.',
      'O regulamento deste ano também endureceu as punições disciplinares: galo que tentar cantar antes da cobrança de escanteio leva cartão amarelo preventivo, e jogadores que chutarem a bola de capotão miniatura para dentro do matagal de xique-xique perdem dois caroços de fava na tabela de classificação.',
      'De acordo com o repórter Cabelo de Palha, os favoritos ao título de 2027 são o Atlético do Sítio Angico — atual tricampeão invicto de posse de asa — e o Esporte Clube Espora Cega, que contratou recentemente um galo-índio canhoto especializado em cobrança de falta com efeito.',
    ],
    editorNote:
      'Fonte: Repórter Cabelo de Palha. A redação de O Papoco esclarece que nenhum galo foi convocado contra a própria vontade; todos assinaram contrato em troca de ração balanceada e sombra após o intervalo.',
    comments: [
      {
        id: 'c8-1',
        author: 'Seu Expedito do Sítio',
        bairro: 'Zona Rural',
        timeAgo: 'há 12 min',
        text: 'Se o repórter Cabelo de Palha falou, tá falado! Meu galo camisa 9 já tá treinando cabeceio na espiga.',
        likes: 53,
      },
      {
        id: 'c8-2',
        author: 'Givanildo da Lourdinha',
        bairro: 'Lourdinha',
        timeAgo: 'há 4 min',
        text: 'Ano passado o juiz terminou o clássico aos 8 minutos porque acabou a água do balde. Espero que em 2027 tenha hidratação!',
        likes: 27,
      },
    ],
  },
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
