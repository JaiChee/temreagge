import type { State, City, Artist, Collective, Venue, Event, NewsArticle, Coverage } from '../types';

export const states: State[] = [
  { id: 'ma', name: 'Maranhão', acronym: 'MA' },
  { id: 'ba', name: 'Bahia', acronym: 'BA' },
  { id: 'sp', name: 'São Paulo', acronym: 'SP' },
  { id: 'rj', name: 'Rio de Janeiro', acronym: 'RJ' }
];

export const cities: City[] = [
  { id: 'slz', name: 'São Luís', stateId: 'ma' },
  { id: 'ssa', name: 'Salvador', stateId: 'ba' },
  { id: 'sao', name: 'São Paulo', stateId: 'sp' },
  { id: 'rio', name: 'Rio de Janeiro', stateId: 'rj' }
];

export const artists: Artist[] = [
  {
    id: 'fauzi-beydoun',
    name: 'Fauzi Beydoun',
    bio: 'Vocalista, guitarrista e compositor principal da Tribo de Jah, uma das maiores bandas de reggae do Brasil, pioneira no Roots Reggae nacional, formada em São Luís, Maranhão.',
    photoUrl: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/fauzibeydounoficial',
    spotify: 'https://open.spotify.com/artist/tribodejah',
    cityId: 'slz',
    history: 'Fauzi Beydoun começou a Tribo de Jah na Escola de Cegos do Maranhão na década de 1980. Com sua voz marcante e letras que mesclam conscientização social, amor e espiritualidade, transformou São Luís na "Jamaica Brasileira". Sua trajetória confunde-se com a própria história da aceitação do reggae no Brasil, abrindo caminhos para que o gênero entrasse de vez na identidade cultural nacional.'
  },
  {
    id: 'edson-gomes',
    name: 'Edson Gomes',
    bio: 'O maior expoente do Reggae Roots militante e social no Brasil. Suas canções retratam com precisão a desigualdade social, a violência urbana e a busca por justiça.',
    photoUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/edsongomesoficial',
    spotify: 'https://open.spotify.com/artist/edsongomes',
    cityId: 'ssa',
    history: 'Nascido em Cachoeira, recôncavo baiano, Edson Gomes iniciou sua carreira no final da década de 1970 influenciado por Bob Marley e Jimmy Cliff. Lançou álbuns icônicos como "Reggae Resistência" (1988), que estabeleceram o padrão de ouro do reggae nacional. Suas composições continuam extremamente atuais e são hinos cantados por gerações em todo o país.'
  },
  {
    id: 'dada-yute',
    name: 'Dada Yute',
    bio: 'Cantor da nova geração paulista do reggae brasileiro. Traz influências do dancehall moderno, do afrobeats e do reggae roots tradicional com letras contemporâneas e melódicas.',
    photoUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/dadayute',
    spotify: 'https://open.spotify.com/artist/dadayute',
    cityId: 'sao',
    history: 'Dada Yute iniciou sua carreira no coletivo Lion Sensation e rapidamente se destacou na cena paulistana. Representou o Brasil em palcos internacionais, incluindo o renomado Rototom Sunsplash na Europa. É um elo crucial entre as raízes do reggae e as batidas urbanas modernas de São Paulo.'
  },
  {
    id: 'jeru-banto',
    name: 'Jeru Banto',
    bio: 'Cantor, compositor e ativista do reggae carioca. Suas letras focam na ancestralidade africana, no autoconhecimento e na crítica à realidade social das periferias do Rio de Janeiro.',
    photoUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/jerubanto',
    spotify: 'https://open.spotify.com/artist/jerubanto',
    cityId: 'rio',
    history: 'Com atuação constante nas favelas e praças públicas do Rio de Janeiro, Jeru Banto consolidou-se como um artista independente de forte conexão popular. Ele mistura o reggae roots tradicional com o sound system clássico jamaicano adaptado ao ritmo do asfalto carioca.'
  },
  {
    id: 'dona-maria',
    name: 'Dona Maria',
    bio: 'Cantora maranhense com voz potente que funde o reggae roots com as batidas tradicionais do Tambor de Crioula e do Bumba Meu Boi, criando o Reggae de Latada moderno.',
    photoUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/donamariareggae',
    cityId: 'slz',
    history: 'Dona Maria iniciou nos coros das radiolas de São Luís e logo despontou em carreira solo. Ela representa a forte presença feminina na cultura reggae maranhense, historicamente dominada por figuras masculinas. Suas canções celebram a cultura negra e a fé.'
  }
];

export const collectives: Collective[] = [
  {
    id: 'radiola-estrela',
    name: 'Radiola Estrela do Som',
    history: 'Fundada na década de 1980 em São Luís, a Estrela do Som é uma das mais tradicionais "radiolas de reggae" (paredões de som) do Maranhão. Famosa por seus exclusivos "melôs" (músicas raras ou versões exclusivas) e pela potência sonora de suas caixas empilhadas que movimentam milhares de dançarinos colados nas noites da capital.',
    members: ['Neto da Estrela', 'Dj Serralheiro', 'Cabeludo Equipe'],
    cityId: 'slz',
    photoUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/radiolaestreladosom'
  },
  {
    id: 'ministereo-publico',
    name: 'Ministereo Publico Sistema de Som',
    history: 'O primeiro Sound System no formato tradicional jamaicano a surgir na Bahia, fundado em 2005. Eles realizam intervenções urbanas nas praças públicas de Salvador, levando a cultura dos DJs (selectors) e MCs (singjays) a milhares de jovens baianos de forma gratuita e independente.',
    members: ['DJ Pureza', 'Regivan Santa Barbara', 'MC Mutambo'],
    cityId: 'ssa',
    photoUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/ministereopublico'
  },
  {
    id: 'dubversao',
    name: 'Dubversão Sistema de Som',
    history: 'Pioneiro da cultura Sound System em São Paulo, na ativa desde 2001. Fundado pelo DJ Yellow P, o coletivo é focado na vertente mais profunda do Dub e do Roots Reggae, prezando pela transmissão de mensagens espirituais e resistência social através de graves que vibram fisicamente na audiência.',
    members: ['Yellow P', 'Jimmy the Selector', 'Mc Jimmy Luv'],
    cityId: 'sao',
    photoUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/dubversaosistemadesom'
  },
  {
    id: 'digitaldubs',
    name: 'Digitaldubs',
    history: 'A principal força do sound system carioca. Desde 2001, o coletivo vem produzindo bailes históricos, lançando produções de estúdio e colaborando com lendas da música jamaicana e nacional. Criaram o selo independente Muzamba e realizam o tradicional "Reggae na Lapa" que atrai multidões no Rio de Janeiro.',
    members: ['Marcus MPC', 'Bnegão', 'Jota3'],
    cityId: 'rio',
    photoUrl: 'https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=600&auto=format&fit=crop&q=80',
    instagram: 'https://instagram.com/digitaldubs'
  }
];

export const venues: Venue[] = [
  {
    id: 'casarao-do-reggae',
    name: 'Casarão do Reggae',
    address: 'Rua do Giz, 102 - Centro Histórico, São Luís - MA',
    capacity: 800,
    cityId: 'slz',
    history: 'Localizado no coração do Centro Histórico (Patrimônio da Humanidade), o Casarão do Reggae é o epicentro do reggae "agarradinho" maranhense. O espaço preserva a arquitetura colonial e oferece uma pista ao ar livre de frente para os casarões com azulejos portugueses, onde as radiolas montam seus paredões de som toda quinta e sábado.',
    photoUrl: 'https://images.unsplash.com/photo-1543791187-df796fa11835?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'casa-das-dunas',
    name: 'Casa das Dunas',
    address: 'Av. Litorânea, 1015 - Calhau, São Luís - MA',
    capacity: 1500,
    cityId: 'slz',
    history: 'Espaço à beira-mar com vista privilegiada para o Oceano Atlântico. Famoso por sediar grandes shows de bandas nacionais e internacionais, combinando a vibe litorânea com a forte tradição reggae da capital maranhense.',
    photoUrl: 'https://images.unsplash.com/photo-1578946956088-940c3b502864?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'senzala-barro-preto',
    name: 'Senzala do Barro Preto',
    address: 'Rua Direita do Curuzu, 228 - Liberdade, Salvador - BA',
    capacity: 2000,
    cityId: 'ssa',
    history: 'A sede histórica do bloco afro Ilê Aiyê, no Curuzu. Um templo da cultura negra onde se realizam bailes de reggae roots e música afro-baiana. Suas paredes respiram resistência e orgulho racial, sendo um marco na formação do som baiano.',
    photoUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'cc-rio-verde',
    name: 'Centro Cultural Rio Verde',
    address: 'Rua Belmiro Braga, 119 - Vila Madalena, São Paulo - SP',
    capacity: 1000,
    cityId: 'sao',
    history: 'Localizado no reduto cultural da Vila Madalena, este centro cultural abriga noites dedicadas ao dub, soundsystem e reggae clássico. O espaço possui quintais com árvores frutíferas e acústica ideal para suportar a pressão dos graves paulistanos.',
    photoUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'ganjah-lapa',
    name: 'Ganjah Lapa',
    address: 'Rua do Rezende, 82 - Lapa, Rio de Janeiro - RJ',
    capacity: 400,
    cityId: 'rio',
    history: 'Ponto de encontro oficial da cultura reggae, dub e rap na Lapa. Além de tabacaria e espaço de debates, funciona como clube noturno onde selectors e MCs locais se reúnem semanalmente sob a influência do reggae roots jamaicano e do sound system alternativo carioca.',
    photoUrl: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=600&auto=format&fit=crop&q=80'
  }
];

export const events: Event[] = [
  // FIM DE SEMANA PRÓXIMO (Hoje é segunda 20/07/2026, fim de semana é 24, 25 e 26/07)
  {
    id: 'roots-festival-slz',
    title: 'Festival Roots da Jamaica Brasileira',
    date: '2026-07-25', // Sábado deste fim de semana
    time: '21:00',
    flyerUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&auto=format&fit=crop&q=80',
    description: 'A maior celebração do reggae de raiz do Maranhão. O encontro histórico de Fauzi Beydoun (Tribo de Jah) e Dona Maria nas pick-ups e palco principal. O Casarão do Reggae tremerá com o grave das melhores caixas e melôs inéditas. Venha curtir o reggae agarradinho no centro histórico!',
    cityId: 'slz',
    venueId: 'casarao-do-reggae',
    artistIds: ['fauzi-beydoun', 'dona-maria'],
    collectiveIds: ['radiola-estrela'],
    category: 'Festival',
    price: 'R$ 40,00'
  },
  {
    id: 'ministereo-sessao-salvador',
    title: 'Ministereo Publico - Sessão Praça Pública',
    date: '2026-07-24', // Sexta-feira deste fim de semana
    time: '18:00',
    flyerUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&auto=format&fit=crop&q=80',
    description: 'O coletivo Ministereo Publico arma seu Sound System tradicional na praça do Curuzu. Convidando o mestre Edson Gomes para uma participação histórica na versão Dubplates. Traga sua energia e sua dança para as ruas de Salvador de forma totalmente gratuita!',
    cityId: 'ssa',
    venueId: 'senzala-barro-preto',
    artistIds: ['edson-gomes'],
    collectiveIds: ['ministereo-publico'],
    category: 'Sound System',
    price: 'Grátis'
  },
  {
    id: 'baile-dubversao-sp',
    title: 'Baile Dubversão - Graves e Resistência',
    date: '2026-07-26', // Domingo deste fim de semana
    time: '16:00',
    flyerUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
    description: 'Tarde clássica de domingo em São Paulo com o Dubversão Sistema de Som. Yellow P comandará as frequências graves do início ao fim com uma seleção puramente analógica. Convidado especial da noite: Dada Yute trazendo líricas afiadas ao vivo no microfone.',
    cityId: 'sao',
    venueId: 'cc-rio-verde',
    artistIds: ['dada-yute'],
    collectiveIds: ['dubversao'],
    category: 'Show',
    price: 'R$ 20,00'
  },
  {
    id: 'lapa-dub-session',
    title: 'Lapa Dub Session - Digitaldubs & Convidados',
    date: '2026-07-25', // Sábado deste fim de semana
    time: '22:00',
    flyerUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format&fit=crop&q=80',
    description: 'A Lapa vai ferver na Lapa Dub Session com o Digitaldubs comandando o baile. O MC convidado Jeru Banto fará um showcase exclusivo com músicas do seu novo álbum. Uma viagem pelas frequências do Dub, Reggae e Dancehall.',
    cityId: 'rio',
    venueId: 'ganjah-lapa',
    artistIds: ['jeru-banto'],
    collectiveIds: ['digitaldubs'],
    category: 'Sound System',
    price: 'R$ 25,00'
  },
  
  // EVENTOS FUTUROS (Agosto 2026)
  {
    id: 'reggae-litoral-slz',
    title: 'Luau Reggae Litoral',
    date: '2026-08-15',
    time: '19:00',
    flyerUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    description: 'Um luau especial na beira da praia com Fauzi Beydoun e banda fazendo um show acústico e intimista, relembrando os maiores clássicos da Tribo de Jah.',
    cityId: 'slz',
    venueId: 'casa-das-dunas',
    artistIds: ['fauzi-beydoun'],
    collectiveIds: [],
    category: 'Show',
    price: 'R$ 50,00'
  },
  {
    id: 'encontro-de-sistemas-sp',
    title: 'Grande Encontro de Sistemas de Som',
    date: '2026-08-22',
    time: '14:00',
    flyerUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&auto=format&fit=crop&q=80',
    description: 'Pela primeira vez em São Paulo, o Dubversão (SP) convida o Digitaldubs (RJ) para um encontro de duas forças do Sound System brasileiro na mesma arena. Duas sessões paralelas de graves pesados.',
    cityId: 'sao',
    venueId: 'cc-rio-verde',
    artistIds: [],
    collectiveIds: ['dubversao', 'digitaldubs'],
    category: 'Festival',
    price: 'R$ 35,00'
  },
  
  // EVENTO PASSADO (Junho 2026 - para coberturas)
  {
    id: 'sao-joao-reggae-2026',
    title: 'São João do Reggae 2026',
    date: '2026-06-24',
    time: '20:00',
    flyerUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop&q=80',
    description: 'Edição histórica que uniu o folclore maranhense com a batida jamaicana. Apresentação especial de Dona Maria e Fauzi Beydoun tocando clássicos juntos no palco histórico do Casarão do Reggae com cobertura fotográfica exclusiva.',
    cityId: 'slz',
    venueId: 'casarao-do-reggae',
    artistIds: ['fauzi-beydoun', 'dona-maria'],
    collectiveIds: ['radiola-estrela'],
    category: 'Festival',
    price: 'R$ 30,00'
  }
];

export const newsArticles: NewsArticle[] = [
  {
    id: 'historia-sound-system-brasil',
    title: 'O Fenômeno dos Sound Systems no Brasil: Resistência e Grave',
    excerpt: 'Conheça a história e a expansão dos coletivos paulistanos, baianos e cariocas que mantêm viva a tradição da cultura reggae de rua.',
    body: 'A cultura Sound System nasceu na Jamaica na década de 1950, mas encontrou terras férteis no Brasil. Enquanto em São Luís o reggae se estruturou em torno das potentes "radiolas", nas capitais como São Paulo, Salvador e Rio de Janeiro, coletivos como Dubversão, Ministereo Publico e Digitaldubs importaram e adaptaram a cultura tradicional dos paredões artesanais autoconstruídos.\n\nEsses sistemas operam como veículos de ativismo político e propagação espiritual. Na capital paulista, o Dubversão de Yellow P começou a ocupar ruas e galpões em 2001, propagando a força do dub clássico. Em Salvador, o Ministereo Publico democratizou as sessões na praça pública, atraindo milhares de jovens baianos. No Rio, a cultura Sound System uniu o reggae ao dancehall e ao rap das favelas. A cena é auto-sustentada e baseia-se no lema DIY (Do It Yourself - Faça Você Mesmo). O impacto desses coletivos é profundo e continua inspirando novas gerações a construir seus próprios sistemas de som pelo país.',
    author: 'Júlio Rasta',
    date: '2026-07-18',
    category: 'Acervo & História',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
    relatedArtistIds: [],
    relatedEventId: 'encontro-de-sistemas-sp'
  },
  {
    id: 'edson-gomes-resistencia-reggae',
    title: 'Edson Gomes e a Poesia da Sobrevivência Social',
    excerpt: 'Análise sobre o impacto lírico e musical de Edson Gomes na formação da consciência política através do Roots Reggae.',
    body: 'Edson Gomes não é apenas um músico; ele é o cronista da realidade invisível do Brasil. Ao longo de quase quatro décadas, canções como "Apocalipse", "Campo de Batalha" e "Malandrinha" serviram como análise sociológica da opressão vivida pelas populações periféricas.\n\nSua música, com batidas pesadas de baixo e bateria características do Roots clássico baiano, cruza as fronteiras do entretenimento. Ao discutir temas como repressão policial, racismo estrutural e crise espiritual, Edson Gomes estabeleceu um legado inabalável que continua a ressoar nas vozes de jovens que o encontram nas ruas, praças e palcos de teatros. Este próximo encontro em Curuzu reafirma sua conexão direta com as comunidades periféricas onde tudo começou.',
    author: 'Aline Roots',
    date: '2026-07-15',
    category: 'Entrevistas',
    imageUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=800&auto=format&fit=crop&q=80',
    relatedArtistIds: ['edson-gomes'],
    relatedEventId: 'ministereo-sessao-salvador'
  },
  {
    id: 'sao-luis-patrimonio-reggae',
    title: 'Como São Luís se tornou a Jamaica Brasileira',
    excerpt: 'Um mergulho na história única do Maranhão, onde o reggae se consolidou no cotidiano através de danças agarradas e radiolas imponentes.',
    body: 'São Luís do Maranhão ostenta orgulhosamente o título de "Jamaica Brasileira". A introdução do reggae na cidade possui lendas difusas: dizem que as primeiras transmissões vinham via ondas de rádio do Caribe ou de discos que aportavam nos navios da capital maranhense.\n\nO que é inegável é que a cidade desenvolveu uma forma de consumir o reggae única no mundo. Ao contrário da Jamaica, em São Luís o reggae é dançado colado, em pares. As radiolas de som, como a Estrela do Som, operam sob contratos de exclusividade com estúdios e cantores locais ou internacionais, gerando músicas apelidadas de "melôs". A capital maranhense criou uma indústria cultural gigantesca em torno das batidas do Roots Reggae, transformando a sonoridade jamaicana em um patrimônio intangível do povo maranhense.',
    author: 'Carlos Rastafari',
    date: '2026-07-10',
    category: 'Memória Cultural',
    imageUrl: 'https://images.unsplash.com/photo-1543791187-df796fa11835?w=800&auto=format&fit=crop&q=80',
    relatedArtistIds: ['fauzi-beydoun', 'dona-maria'],
    relatedEventId: 'sao-joao-reggae-2026'
  }
];

export const coverages: Coverage[] = [
  {
    id: 'cobertura-sao-joao-2026',
    title: 'Cobertura: São João do Reggae 2026',
    eventId: 'sao-joao-reggae-2026',
    photoGallery: [
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop&q=80'
    ],
    videoUrls: ['https://www.youtube.com/watch?v=mock-saojoao'],
    credits: 'Foco Roots Imagens / Pedro Rasta',
    date: '2026-06-25'
  }
];
