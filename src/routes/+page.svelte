<script lang="ts">
  import { events, artists, collectives, newsArticles, coverages, cities, states, venues } from '$lib/data/mockData';
  import { 
    Calendar, 
    MapPin, 
    ChevronRight, 
    ChevronLeft, 
    Camera, 
    Play, 
    Users, 
    ArrowRight, 
    Music, 
    Tag, 
    ExternalLink, 
    Clock 
  } from '@lucide/svelte';

  // --- ESTADO HERO EDITORAL ROTATIVO ---
  let currentHeroIndex = $state(0);
  const heroItems = [
    {
      type: 'Notícia',
      category: 'Memória Cultural',
      title: 'Como São Luís se tornou a Jamaica Brasileira',
      description: 'Mergulhe no fenômeno das radiolas de som e no estilo único de dançar agarradinho que consolidou a capital maranhense como a maior capital do reggae fora da Jamaica.',
      imageUrl: 'https://images.unsplash.com/photo-1543791187-df796fa11835?w=1200&auto=format&fit=crop&q=80',
      link: '#noticia/sao-luis-patrimonio-reggae',
      badgeColor: 'bg-accent-green text-main border-accent-green/30'
    },
    {
      type: 'Evento Destaque',
      category: 'Festival Roots',
      title: 'Festival Roots da Jamaica Brasileira 2026',
      description: 'O histórico encontro de Fauzi Beydoun e Dona Maria nas pick-ups e palco do Casarão do Reggae neste fim de semana.',
      imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&auto=format&fit=crop&q=80',
      link: '/evento/roots-festival-slz',
      badgeColor: 'bg-accent-gold text-primary border-accent-gold/30'
    },
    {
      type: 'Entrevista',
      category: 'Resistência & Arte',
      title: 'Edson Gomes e a Poesia da Sobrevivência Social',
      description: 'Análise sobre o impacto lírico e musical de Edson Gomes na formação da consciência política através do Roots Reggae nacional.',
      imageUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=1200&auto=format&fit=crop&q=80',
      link: '#noticia/edson-gomes-resistencia-reggae',
      badgeColor: 'bg-accent-red text-main border-accent-red/30'
    }
  ];

  function nextHero() {
    currentHeroIndex = (currentHeroIndex + 1) % heroItems.length;
  }

  function prevHero() {
    currentHeroIndex = (currentHeroIndex - 1 + heroItems.length) % heroItems.length;
  }

  // --- FILTROS DE AGENDA RÁPIDA (FIM DE SEMANA) ---
  let selectedStateFilter = $state('all'); // 'all', 'ma', 'ba', 'sp', 'rj'

  // Filtramos os próximos eventos do fim de semana do mock (datas: 24, 25 e 26 de Julho de 2026)
  const weekendDates = ['2026-07-24', '2026-07-25', '2026-07-26'];
  const weekendEvents = $derived(
    events.filter(e => {
      const matchesDate = weekendDates.includes(e.date);
      const city = cities.find(c => c.id === e.cityId);
      const matchesState = selectedStateFilter === 'all' || (city && city.stateId === selectedStateFilter);
      return matchesDate && matchesState;
    })
  );

  // Auxiliares para resolver relações
  function getVenueName(venueId: string) {
    return venues.find(v => v.id === venueId)?.name || 'Espaço Cultural';
  }

  function getCityName(cityId: string) {
    const city = cities.find(c => c.id === cityId);
    const state = states.find(s => s.id === city?.stateId);
    return city && state ? `${city.name} - ${state.acronym}` : 'Brasil';
  }

  // Formatação de data amigável: "Sáb, 25 de Julho"
  function formatDateString(dateStr: string) {
    const [year, month, day] = dateStr.split('-');
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    const weekday = date.toLocaleDateString('pt-BR', { weekday: 'short' });
    const capitalizedWeekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);
    return `${capitalizedWeekday}, ${day}/${month}`;
  }
</script>

<div class="space-y-24 pb-24">
  <!-- HERO SECTION EDITORIAL -->
  <section class="relative h-[80vh] min-h-[500px] w-full overflow-hidden flex items-end">
    <!-- Imagem de Fundo com Fade de Gradiente -->
    {#each heroItems as item, idx}
      {#if currentHeroIndex === idx}
        <div class="absolute inset-0 z-0 transition-opacity duration-700 ease-in-out opacity-100">
          <img 
            src={item.imageUrl} 
            alt={item.title} 
            class="w-full h-full object-cover object-center filter brightness-50"
          />
          <!-- Gradiente editorial luxuoso -->
          <div class="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-primary/80 via-transparent to-transparent"></div>
        </div>
      {/if}
    {/each}

    <!-- Conteúdo do Hero -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-16">
      <div class="max-w-3xl space-y-6">
        <!-- Badge -->
        <span class="inline-block px-3 py-1 text-xs font-display font-black uppercase tracking-wider rounded-md border border-white/10 {heroItems[currentHeroIndex].badgeColor}">
          {heroItems[currentHeroIndex].type} : {heroItems[currentHeroIndex].category}
        </span>
        
        <!-- Título -->
        <h1 class="text-4xl sm:text-6xl font-display font-black tracking-tight leading-none text-main">
          {heroItems[currentHeroIndex].title}
        </h1>

        <!-- Descrição -->
        <p class="text-lg text-main/80 font-normal leading-relaxed max-w-2xl">
          {heroItems[currentHeroIndex].description}
        </p>

        <!-- Botões de Ação -->
        <div class="flex flex-wrap gap-4 pt-2">
          <a 
            href={heroItems[currentHeroIndex].link} 
            class="bg-accent-gold text-primary font-display font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-white hover:text-primary transition-all duration-300 shadow-xl shadow-accent-gold/20"
          >
            Acessar Conteúdo
          </a>
          <a 
            href="/agenda" 
            class="bg-white/10 hover:bg-white/20 border border-white/20 text-main font-display font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-colors"
          >
            Ver Agenda Completa
          </a>
        </div>
      </div>
    </div>

    <!-- Setas de Navegação Editorial -->
    <div class="absolute right-4 sm:right-8 bottom-16 z-20 flex gap-2">
      <button 
        onclick={prevHero} 
        class="p-3 rounded-full bg-black/60 border border-white/10 hover:bg-accent-gold hover:text-primary transition-all text-main"
        aria-label="Destaque Anterior"
      >
        <ChevronLeft size={20} />
      </button>
      <button 
        onclick={nextHero} 
        class="p-3 rounded-full bg-black/60 border border-white/10 hover:bg-accent-gold hover:text-primary transition-all text-main"
        aria-label="Próximo Destaque"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  </section>

  <!-- WIDGET AGENDA RÁPIDA (FIM DE SEMANA) -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span class="w-2.5 h-2.5 rounded-full bg-accent-gold"></span>
          <span class="text-xs font-display font-black uppercase tracking-wider text-accent-gold">Radar TemReggae</span>
        </div>
        <h2 class="text-3xl sm:text-4xl font-display font-black text-main uppercase">
          Neste Fim de Semana <span class="text-accent-green">no Brasil</span>
        </h2>
        <p class="text-sm text-main/60 mt-1">Sessões, shows e encontros nacionais de sexta a domingo.</p>
      </div>

      <!-- Filtro Rápido por Estado -->
      <div class="flex flex-wrap gap-2">
        <button 
          onclick={() => selectedStateFilter = 'all'} 
          class="px-4 py-2 text-xs font-display font-bold uppercase rounded-lg border transition-all {selectedStateFilter === 'all' ? 'bg-accent-gold text-primary border-accent-gold' : 'bg-white/5 border-white/10 text-main/80 hover:bg-white/10'}"
        >
          Nacional
        </button>
        {#each states as state}
          <button 
            onclick={() => selectedStateFilter = state.id} 
            class="px-4 py-2 text-xs font-display font-bold uppercase rounded-lg border transition-all {selectedStateFilter === state.id ? 'bg-accent-gold text-primary border-accent-gold' : 'bg-white/5 border-white/10 text-main/80 hover:bg-white/10'}"
          >
            {state.acronym}
          </button>
        {/each}
      </div>
    </div>

    <!-- Grid de Eventos do Fim de Semana -->
    {#if weekendEvents.length > 0}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each weekendEvents as event}
          <div class="group bg-[#121316] border border-white/5 hover:border-accent-gold/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/50">
            <!-- Flyer Imagem / Capa -->
            <div class="relative h-48 overflow-hidden">
              <img 
                src={event.flyerUrl} 
                alt={event.title} 
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#121316] to-transparent"></div>
              
              <!-- Data Badge -->
              <div class="absolute top-4 left-4 bg-accent-red text-main text-xs font-display font-black uppercase px-3 py-1.5 rounded-lg border border-accent-red/20 flex items-center gap-1.5 shadow-md">
                <Clock size={12} />
                {formatDateString(event.date)}
              </div>

              <!-- Categoria -->
              <span class="absolute top-4 right-4 bg-primary/80 backdrop-blur-md text-accent-gold border border-white/10 text-[10px] font-display font-black uppercase px-2.5 py-1 rounded">
                {event.category}
              </span>
            </div>

            <!-- Detalhes do Card -->
            <div class="p-6 flex-grow flex flex-col justify-between space-y-6">
              <div class="space-y-3">
                <!-- Cidade / Local -->
                <div class="flex items-center gap-1.5 text-xs text-accent-green font-semibold">
                  <MapPin size={14} />
                  <span>{getCityName(event.cityId)} • {getVenueName(event.venueId)}</span>
                </div>

                <!-- Título -->
                <h3 class="text-xl font-display font-bold text-main group-hover:text-accent-gold transition-colors line-clamp-1">
                  {event.title}
                </h3>

                <!-- Descrição Curta -->
                <p class="text-xs text-main/60 line-clamp-3 leading-relaxed">
                  {event.description}
                </p>
              </div>

              <!-- Lineup / Footer do Card -->
              <div class="pt-4 border-t border-white/5 space-y-4">
                <!-- Badges de artistas interligados -->
                {#if event.artistIds.length > 0 || event.collectiveIds.length > 0}
                  <div class="flex flex-wrap gap-1.5">
                    {#each event.artistIds as artId}
                      {@const artistObj = artists.find(a => a.id === artId)}
                      {#if artistObj}
                        <a 
                          href="/artista/{artId}" 
                          class="text-[10px] font-semibold bg-white/5 hover:bg-accent-green/20 hover:text-main text-main/70 border border-white/10 rounded-md px-2 py-0.5 transition-colors"
                        >
                          🎤 {artistObj.name}
                        </a>
                      {/if}
                    {/each}
                    {#each event.collectiveIds as colId}
                      {@const collectiveObj = collectives.find(c => c.id === colId)}
                      {#if collectiveObj}
                        <a 
                          href="/coletivo/{colId}" 
                          class="text-[10px] font-semibold bg-white/5 hover:bg-accent-gold/20 hover:text-main text-main/70 border border-white/10 rounded-md px-2 py-0.5 transition-colors"
                        >
                          🔊 {collectiveObj.name}
                        </a>
                      {/if}
                    {/each}
                  </div>
                {/if}

                <!-- Botão Ver Mais -->
                <a 
                  href="/evento/{event.id}" 
                  class="w-full flex items-center justify-center gap-1.5 bg-white/5 group-hover:bg-accent-gold group-hover:text-primary text-main font-display font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all duration-300"
                >
                  Ver Ficha e Ingressos
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        {/each}
      </div>
    {:else}
      <!-- Sem Eventos -->
      <div class="bg-[#121316] border border-white/5 rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4">
        <Calendar size={48} class="mx-auto text-main/30" />
        <h3 class="text-lg font-display font-bold text-main">Nenhum evento neste fim de semana</h3>
        <p class="text-xs text-main/50 max-w-md mx-auto">
          Não encontramos eventos cadastrados para o estado selecionado neste período. Colabore com o acervo enviando sua agenda local!
        </p>
        <a 
          href="#colaborar" 
          class="inline-block bg-accent-gold text-primary font-display font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg hover:bg-white transition-colors"
        >
          Enviar Evento
        </a>
      </div>
    {/if}
  </section>

  <!-- ÚLTIMAS COBERTURAS & ACERVO -->
  <section id="acervo" class="bg-[#07080a] border-y border-white/5 py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <span class="w-2.5 h-2.5 rounded-full bg-accent-red animate-pulse"></span>
            <span class="text-xs font-display font-black uppercase tracking-wider text-accent-red">Memória Viva</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-display font-black text-main uppercase">
            Coberturas & <span class="text-accent-gold">Preservação</span>
          </h2>
          <p class="text-sm text-main/60 mt-1">Registros audiovisuais e históricos do movimento no Brasil.</p>
        </div>
        
        <a 
          href="/#acervo" 
          class="flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-accent-gold hover:text-white transition-colors"
        >
          Acessar Acervo Histórico
          <ChevronRight size={16} />
        </a>
      </div>

      <!-- Grid de Coberturas -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Destaque de Galeria de Fotos -->
        {#each coverages as cov}
          {@const eventObj = events.find(e => e.id === cov.eventId)}
          <div class="lg:col-span-2 group relative h-96 rounded-2xl overflow-hidden shadow-lg border border-white/5">
            <!-- Imagem de capa da cobertura -->
            <img 
              src={cov.photoGallery[0]} 
              alt={cov.title} 
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-50"
            />
            <!-- Overlay escuro -->
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

            <!-- Conteúdo -->
            <div class="absolute bottom-0 inset-x-0 p-8 space-y-4">
              <div class="flex items-center gap-4">
                <span class="flex items-center gap-1 bg-accent-gold text-primary text-[10px] font-display font-black uppercase px-2 py-1 rounded">
                  <Camera size={12} />
                  FOTOS
                </span>
                <span class="text-xs text-main/50 font-semibold">{formatDateString(cov.date)}</span>
              </div>

              <h3 class="text-2xl sm:text-3xl font-display font-black text-main uppercase leading-tight">
                {cov.title}
              </h3>
              
              <!-- Relacionamento: Local do evento -->
              {#if eventObj}
                <p class="text-xs text-main/60">
                  Evento realizado em: <strong>{getVenueName(eventObj.venueId)}</strong> ({getCityName(eventObj.cityId)})
                </p>
              {/if}

              <div class="pt-2 flex flex-wrap gap-4 items-center justify-between text-xs text-main/40 border-t border-white/10">
                <span>Créditos: <strong>{cov.credits}</strong></span>
                <button class="flex items-center gap-1 text-accent-gold hover:text-white transition-colors font-bold uppercase tracking-wider text-[11px]">
                  Ver Galeria Completa ({cov.photoGallery.length} fotos)
                  <ExternalLink size={12} />
                </button>
              </div>
            </div>
          </div>
        {/each}

        <!-- Card de Artigo de Histórico / Acervo -->
        {#each newsArticles.filter(art => art.category === 'Acervo & História').slice(0, 1) as art}
          <div class="bg-[#121316] border border-white/5 rounded-2xl p-8 flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <span class="inline-block text-[10px] font-display font-black uppercase tracking-wider text-accent-green bg-accent-green/10 border border-accent-green/20 px-2.5 py-1 rounded">
                {art.category}
              </span>
              <h3 class="text-xl font-display font-bold text-main uppercase leading-snug">
                {art.title}
              </h3>
              <p class="text-xs text-main/60 leading-relaxed">
                {art.excerpt}
              </p>
            </div>
            
            <div class="space-y-4">
              <div class="flex items-center gap-3 text-xs">
                <div class="w-8 h-8 rounded-full bg-accent-gold/20 flex items-center justify-center font-display font-bold text-accent-gold">
                  {art.author.charAt(0)}
                </div>
                <div>
                  <div class="font-semibold text-main">{art.author}</div>
                  <div class="text-[10px] text-main/40">{formatDateString(art.date)}</div>
                </div>
              </div>
              
              <a 
                href="#artigos" 
                class="w-full flex items-center justify-center gap-1.5 bg-white/5 hover:bg-accent-gold hover:text-primary text-main font-display font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all duration-300"
              >
                Ler Artigo Completo
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- DESTAQUES DA CENA (ARTISTAS & COLETIVOS) -->
  <section id="artistas" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span class="w-2.5 h-2.5 rounded-full bg-accent-green"></span>
          <span class="text-xs font-display font-black uppercase tracking-wider text-accent-green">Identidade e Voz</span>
        </div>
        <h2 class="text-3xl sm:text-4xl font-display font-black text-main uppercase">
          Gigantes & <span class="text-accent-gold">Novos Sons</span>
        </h2>
        <p class="text-sm text-main/60 mt-1">Perfis de artistas, bandas e sistemas de som do reggae brasileiro.</p>
      </div>
    </div>

    <!-- Carrossel de Perfis em Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <!-- Artistas Destaque -->
      {#each artists.slice(0, 2) as artist}
        <div class="group bg-[#121316] border border-white/5 hover:border-accent-green/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/50">
          <div class="relative h-64 overflow-hidden">
            <img 
              src={artist.photoUrl} 
              alt={artist.name} 
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-90"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#121316] to-transparent"></div>
            <!-- Cidade Pin -->
            <div class="absolute top-4 left-4 bg-primary/80 backdrop-blur-md text-main/90 text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5">
              <MapPin size={12} class="text-accent-green" />
              {getCityName(artist.cityId)}
            </div>
            
            <span class="absolute bottom-4 left-6 text-xs font-display font-black text-accent-gold uppercase tracking-wider">
              🎤 ARTISTA
            </span>
          </div>

          <div class="p-6 flex-grow flex flex-col justify-between space-y-6">
            <div class="space-y-2">
              <h3 class="text-2xl font-display font-bold text-main group-hover:text-accent-green transition-colors">
                {artist.name}
              </h3>
              <p class="text-xs text-main/60 leading-relaxed line-clamp-3">
                {artist.bio}
              </p>
            </div>

            <a 
              href="/artista/{artist.id}" 
              class="w-full flex items-center justify-center gap-1.5 bg-white/5 group-hover:bg-accent-green group-hover:text-main text-main font-display font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all duration-300"
            >
              Conhecer Trajetória
              <ChevronRight size={14} />
            </a>
          </div>
        </div>
      {/each}

      <!-- Coletivos Destaque -->
      {#each collectives.slice(0, 1) as collective}
        <div class="group bg-[#121316] border border-white/5 hover:border-accent-gold/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/50">
          <div class="relative h-64 overflow-hidden">
            <img 
              src={collective.photoUrl} 
              alt={collective.name} 
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-90"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#121316] to-transparent"></div>
            <!-- Cidade Pin -->
            <div class="absolute top-4 left-4 bg-primary/80 backdrop-blur-md text-main/90 text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5">
              <MapPin size={12} class="text-accent-gold" />
              {getCityName(collective.cityId)}
            </div>
            
            <span class="absolute bottom-4 left-6 text-xs font-display font-black text-accent-gold uppercase tracking-wider">
              🔊 SOUND SYSTEM
            </span>
          </div>

          <div class="p-6 flex-grow flex flex-col justify-between space-y-6">
            <div class="space-y-2">
              <h3 class="text-2xl font-display font-bold text-main group-hover:text-accent-gold transition-colors">
                {collective.name}
              </h3>
              <p class="text-xs text-main/60 leading-relaxed line-clamp-3">
                {collective.history}
              </p>
            </div>

            <a 
              href="/coletivo/{collective.id}" 
              class="w-full flex items-center justify-center gap-1.5 bg-white/5 group-hover:bg-accent-gold group-hover:text-primary text-main font-display font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all duration-300"
            >
              Conhecer Coletivo
              <ChevronRight size={14} />
            </a>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <!-- CARTA DE COLABORAÇÃO -->
  <section id="colaborar" class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="bg-gradient-to-br from-accent-gold/15 to-accent-green/5 border border-accent-gold/20 rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
      <!-- Decorativos de Luz -->
      <div class="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-accent-gold/10 filter blur-3xl"></div>
      <div class="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-accent-green/10 filter blur-3xl"></div>

      <div class="space-y-4 max-w-lg relative z-10 text-center md:text-left">
        <span class="inline-block text-[10px] font-display font-black uppercase bg-accent-gold text-primary px-3 py-1 rounded-full">
          CONSTRUÇÃO COLETIVA
        </span>
        <h2 class="text-3xl font-display font-black text-main uppercase">
          Envie Eventos de Reggae da <span class="text-accent-gold">sua Região!</span>
        </h2>
        <p class="text-xs text-main/60 leading-relaxed">
          Tem um sound system organizando um baile na sua cidade? Vai rolar uma banda de roots local? O TemReggae é feito por e para a comunidade. Envie as informações e faça parte do maior acervo cultural do país.
        </p>
      </div>

      <button class="shrink-0 relative z-10 bg-accent-gold text-primary font-display font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-white hover:text-primary transition-all duration-300 shadow-lg shadow-accent-gold/20 hover:-translate-y-0.5">
        Cadastrar Baile / Evento
      </button>
    </div>
  </section>
</div>
