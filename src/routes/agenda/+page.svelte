<script lang="ts">
  import { events, artists, collectives, venues, cities, states } from '$lib/data/mockData';
  import { 
    Calendar, 
    MapPin, 
    Search, 
    Filter, 
    SlidersHorizontal, 
    ChevronRight, 
    Clock, 
    Tag, 
    DollarSign, 
    Info 
  } from '@lucide/svelte';

  // --- FILTROS DE BUSCA ---
  let searchQuery = $state('');
  let selectedState = $state('all');
  let selectedCity = $state('all');
  let selectedDateRange = $state('all'); // 'all', 'today', 'weekend', 'month'
  let selectedCategory = $state('all'); // 'all', 'Show', 'Sound System', 'Festival', 'Palestra'

  // Quando o estado muda, resetar a cidade selecionada para evitar inconsistência
  $effect(() => {
    if (selectedState) {
      selectedCity = 'all';
    }
  });

  // Lista de cidades filtradas com base no estado selecionado
  const filteredCities = $derived(
    selectedState === 'all' 
      ? cities 
      : cities.filter(c => c.stateId === selectedState)
  );

  // Hoje no mock é 20/07/2026
  const TODAY_STR = '2026-07-20';
  const weekendDates = ['2026-07-24', '2026-07-25', '2026-07-26'];

  // Lógica Reativa de Filtragem usando $derived
  const filteredEvents = $derived(
    events.filter(event => {
      // 1. Filtro por Busca Textual (Título, Descrição, Artistas ou Coletivos)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = event.title.toLowerCase().includes(query);
        const matchesDesc = event.description.toLowerCase().includes(query);
        
        // Buscar se o nome de algum artista bate com a busca
        const matchesArtist = event.artistIds.some(artId => {
          const art = artists.find(a => a.id === artId);
          return art && art.name.toLowerCase().includes(query);
        });

        // Buscar se o nome de algum coletivo bate com a busca
        const matchesCollective = event.collectiveIds.some(colId => {
          const col = collectives.find(c => c.id === colId);
          return col && col.name.toLowerCase().includes(query);
        });

        if (!matchesTitle && !matchesDesc && !matchesArtist && !matchesCollective) {
          return false;
        }
      }

      // 2. Filtro por Estado
      if (selectedState !== 'all') {
        const city = cities.find(c => c.id === event.cityId);
        if (!city || city.stateId !== selectedState) {
          return false;
        }
      }

      // 3. Filtro por Cidade
      if (selectedCity !== 'all' && event.cityId !== selectedCity) {
        return false;
      }

      // 4. Filtro por Categoria
      if (selectedCategory !== 'all' && event.category !== selectedCategory) {
        return false;
      }

      // 5. Filtro por Data
      if (selectedDateRange !== 'all') {
        if (selectedDateRange === 'today') {
          return event.date === TODAY_STR;
        } else if (selectedDateRange === 'weekend') {
          return weekendDates.includes(event.date);
        } else if (selectedDateRange === 'month') {
          // Julho de 2026
          return event.date.startsWith('2026-07');
        }
      }

      return true;
    })
  );

  // Auxiliares para relacionamentos
  function getVenueName(venueId: string) {
    return venues.find(v => v.id === venueId)?.name || 'Espaço Cultural';
  }

  function getCityName(cityId: string) {
    const city = cities.find(c => c.id === cityId);
    const state = states.find(s => s.id === city?.stateId);
    return city && state ? `${city.name} - ${state.acronym}` : 'Brasil';
  }

  // Obter detalhes de data estilizados
  function getDayNumber(dateStr: string) {
    return dateStr.split('-')[2];
  }

  function getMonthLabel(dateStr: string) {
    const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
    const monthIdx = Number(dateStr.split('-')[1]) - 1;
    return months[monthIdx];
  }

  function getWeekdayLabel(dateStr: string) {
    const [year, month, day] = dateStr.split('-');
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    const label = date.toLocaleDateString('pt-BR', { weekday: 'short' });
    return label.replace('.', '').toUpperCase();
  }

  // Categorias disponíveis para filtro
  const categoriesList = ['Show', 'Sound System', 'Festival', 'Palestra', 'Encontro'];
</script>

<svelte:head>
  <title>Agenda Nacional do Reggae | TemReggae</title>
  <meta name="description" content="Busque e filtre shows, festivais e bailes de Sound System da cultura reggae brasileira." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
  
  <!-- CABEÇALHO DA PÁGINA -->
  <div class="space-y-4">
    <div class="flex items-center gap-2">
      <span class="w-2.5 h-2.5 rounded-full bg-accent-gold"></span>
      <h1 class="text-sm font-display font-black uppercase tracking-wider text-accent-gold">Painel de Eventos</h1>
    </div>
    <h2 class="text-4xl sm:text-5xl font-display font-black text-main uppercase">
      Agenda Nacional <span class="text-accent-green">de Reggae</span>
    </h2>
    <p class="text-sm text-main/60 max-w-2xl leading-relaxed">
      Descubra de forma relacional os próximos bailes, festivais e sessões que movimentam o asfalto, a praia e as praças públicas pelo Brasil.
    </p>
  </div>

  <!-- CONTAINER DE BUSCA E FILTROS -->
  <section class="bg-[#121316] border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
    <div class="flex items-center gap-2 text-main border-b border-white/5 pb-4">
      <SlidersHorizontal size={18} class="text-accent-gold" />
      <span class="font-display font-bold uppercase tracking-wider text-sm">Filtros Avançados</span>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      
      <!-- 1. Campo de Busca -->
      <div class="lg:col-span-2 space-y-2">
        <label for="search-input" class="block text-xs font-display font-bold uppercase tracking-wider text-main/50">Buscar por Termo</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-3 flex items-center text-main/40">
            <Search size={16} />
          </span>
          <input 
            id="search-input"
            type="text" 
            placeholder="Nome, artista, coletivo ou local..." 
            bind:value={searchQuery}
            class="w-full bg-primary border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-main placeholder-main/30 focus:border-accent-gold focus:outline-none transition-colors"
          />
        </div>
      </div>

      <!-- 2. Filtro de Estado -->
      <div class="space-y-2">
        <label for="state-filter" class="block text-xs font-display font-bold uppercase tracking-wider text-main/50">Estado (UF)</label>
        <select 
          id="state-filter"
          bind:value={selectedState}
          class="w-full bg-primary border border-white/10 rounded-xl py-3 px-4 text-sm text-main focus:border-accent-gold focus:outline-none transition-colors"
        >
          <option value="all">Todos os Estados</option>
          {#each states as state}
            <option value={state.id}>{state.name} ({state.acronym})</option>
          {/each}
        </select>
      </div>

      <!-- 3. Filtro de Cidade (Reativo) -->
      <div class="space-y-2">
        <label for="city-filter" class="block text-xs font-display font-bold uppercase tracking-wider text-main/50">Cidade</label>
        <select 
          id="city-filter"
          bind:value={selectedCity}
          class="w-full bg-primary border border-white/10 rounded-xl py-3 px-4 text-sm text-main focus:border-accent-gold focus:outline-none transition-colors"
        >
          <option value="all">Todas as Cidades</option>
          {#each filteredCities as city}
            <option value={city.id}>{city.name}</option>
          {/each}
        </select>
      </div>

      <!-- 4. Filtro de Data -->
      <div class="space-y-2">
        <label for="date-filter" class="block text-xs font-display font-bold uppercase tracking-wider text-main/50">Período</label>
        <select 
          id="date-filter"
          bind:value={selectedDateRange}
          class="w-full bg-primary border border-white/10 rounded-xl py-3 px-4 text-sm text-main focus:border-accent-gold focus:outline-none transition-colors"
        >
          <option value="all">Qualquer Data</option>
          <option value="today">Hoje (20/07)</option>
          <option value="weekend">Este Fim de Semana (24 a 26/07)</option>
          <option value="month">Este Mês (Julho)</option>
        </select>
      </div>
    </div>

    <!-- Filtros de Categorias em Linha -->
    <div class="pt-4 border-t border-white/5 flex flex-wrap items-center gap-3">
      <span class="text-xs font-display font-bold uppercase tracking-wider text-main/40">Categorias:</span>
      <button 
        onclick={() => selectedCategory = 'all'}
        class="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all {selectedCategory === 'all' ? 'bg-accent-green text-main border-accent-green' : 'bg-primary border-white/10 text-main/60 hover:bg-white/5 hover:text-main'}"
      >
        Todas
      </button>
      {#each categoriesList as category}
        <button 
          onclick={() => selectedCategory = category}
          class="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all {selectedCategory === category ? 'bg-accent-green text-main border-accent-green' : 'bg-primary border-white/10 text-main/60 hover:bg-white/5 hover:text-main'}"
        >
          {category}
        </button>
      {/each}
    </div>
  </section>

  <!-- CONTADOR E RESULTADOS -->
  <section class="space-y-8">
    <div class="flex items-center justify-between text-sm text-main/55 font-medium border-b border-white/5 pb-2">
      <span>Exibindo <strong>{filteredEvents.length}</strong> eventos encontrados</span>
      {#if searchQuery || selectedState !== 'all' || selectedCity !== 'all' || selectedCategory !== 'all' || selectedDateRange !== 'all'}
        <button 
          onclick={() => {
            searchQuery = '';
            selectedState = 'all';
            selectedCity = 'all';
            selectedDateRange = 'all';
            selectedCategory = 'all';
          }}
          class="text-accent-gold hover:underline"
        >
          Limpar todos os filtros
        </button>
      {/if}
    </div>

    <!-- GRID DE EVENTOS DA BUSCA -->
    {#if filteredEvents.length > 0}
      <div class="grid grid-cols-1 gap-6">
        {#each filteredEvents as event}
          <!-- Card de Linha Relacional Premium -->
          <div class="group bg-[#121316] border border-white/5 hover:border-accent-gold/35 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-stretch transition-all duration-300 hover:shadow-xl hover:shadow-black/40">
            
            <!-- Box de Data Estilo Calendário Editorial -->
            <div class="flex md:flex-col justify-center items-center gap-1 bg-primary border border-white/10 rounded-xl p-4 w-full md:w-28 shrink-0 text-center select-none">
              <span class="text-xs font-display font-black text-accent-green tracking-widest">{getWeekdayLabel(event.date)}</span>
              <span class="text-3xl sm:text-4xl font-display font-black text-main">{getDayNumber(event.date)}</span>
              <span class="text-xs font-display font-black text-accent-gold tracking-widest">{getMonthLabel(event.date)}</span>
            </div>

            <!-- Informações do Evento -->
            <div class="flex-grow flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <!-- Top Tags -->
                <div class="flex flex-wrap items-center gap-3">
                  <span class="text-[10px] font-display font-black uppercase text-accent-gold border border-accent-gold/20 px-2 py-0.5 rounded bg-accent-gold/5">
                    {event.category}
                  </span>
                  
                  <div class="flex items-center gap-1.5 text-xs text-main/50 font-semibold">
                    <MapPin size={12} class="text-accent-green" />
                    <span>{getCityName(event.cityId)} • <strong>{getVenueName(event.venueId)}</strong></span>
                  </div>
                </div>

                <!-- Título -->
                <a href="/evento/{event.id}" class="block">
                  <h3 class="text-xl sm:text-2xl font-display font-bold text-main group-hover:text-accent-gold transition-colors leading-snug">
                    {event.title}
                  </h3>
                </a>

                <!-- Descrição -->
                <p class="text-xs text-main/60 leading-relaxed max-w-3xl line-clamp-2">
                  {event.description}
                </p>
              </div>

              <!-- Tags Relacionadas (Lineup de Artistas e Coletivos) -->
              <div class="pt-4 border-t border-white/5 flex flex-wrap gap-2 items-center">
                <span class="text-[10px] font-display font-bold uppercase tracking-wider text-main/40 flex items-center gap-1">
                  <Tag size={10} /> Line-up:
                </span>
                
                {#if event.artistIds.length === 0 && event.collectiveIds.length === 0}
                  <span class="text-xs text-main/40 italic">Sem artistas informados</span>
                {/if}

                {#each event.artistIds as artId}
                  {@const artist = artists.find(a => a.id === artId)}
                  {#if artist}
                    <a 
                      href="/artista/{artId}" 
                      class="text-[10px] font-semibold text-main/80 bg-white/5 border border-white/10 hover:border-accent-green hover:text-white rounded-md px-2.5 py-1 transition-colors"
                    >
                      🎤 {artist.name}
                    </a>
                  {/if}
                {/each}

                {#each event.collectiveIds as colId}
                  {@const collective = collectives.find(c => c.id === colId)}
                  {#if collective}
                    <a 
                      href="/coletivo/{colId}" 
                      class="text-[10px] font-semibold text-main/80 bg-white/5 border border-white/10 hover:border-accent-gold hover:text-white rounded-md px-2.5 py-1 transition-colors"
                    >
                      🔊 {collective.name}
                    </a>
                  {/if}
                {/each}
              </div>
            </div>

            <!-- Lado Direito: Preço e Botão -->
            <div class="w-full md:w-48 shrink-0 flex flex-row md:flex-col justify-between md:justify-center items-center md:items-end gap-4 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6">
              <div class="text-left md:text-right">
                <span class="block text-[10px] font-display font-bold uppercase tracking-wider text-main/40">Entrada</span>
                <span class="text-lg font-display font-black text-main">{event.price || 'Grátis'}</span>
              </div>

              <a 
                href="/evento/{event.id}"
                class="bg-accent-gold text-primary font-display font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl hover:bg-white hover:text-primary transition-all duration-300 flex items-center gap-1.5 shadow-lg shadow-accent-gold/10"
              >
                Detalhes
                <ChevronRight size={14} />
              </a>
            </div>

          </div>
        {/each}
      </div>
    {:else}
      <!-- Nenhum Resultado Encontrado -->
      <div class="bg-[#121316] border border-white/5 rounded-2xl p-16 text-center max-w-xl mx-auto space-y-4">
        <SlidersHorizontal size={48} class="mx-auto text-main/20" />
        <h3 class="text-xl font-display font-bold text-main">Nenhum evento encontrado</h3>
        <p class="text-xs text-main/50 max-w-md mx-auto">
          Não conseguimos encontrar eventos que correspondam aos filtros selecionados. Tente ajustar os termos de busca ou mudar os filtros de cidade/data.
        </p>
        <button 
          onclick={() => {
            searchQuery = '';
            selectedState = 'all';
            selectedCity = 'all';
            selectedDateRange = 'all';
            selectedCategory = 'all';
          }}
          class="bg-accent-gold text-primary font-display font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg hover:bg-white transition-colors"
        >
          Limpar Filtros e Tentar Novamente
        </button>
      </div>
    {/if}
  </section>

  <!-- SEÇÃO DE QUERIES FUTURAS - NOTA DE DESENVOLVEDOR -->
  <section class="border-t border-white/10 pt-12 text-center text-xs text-main/30 space-y-2">
    <p>
      // TODO: Substituir por query Supabase relacionando tabelas:
    </p>
    <code class="block bg-black/40 p-4 rounded-xl max-w-3xl mx-auto font-mono text-left overflow-x-auto text-accent-gold">
      const &#123; data, error &#125; = await supabase<br/>
      &nbsp;&nbsp;.from('events')<br/>
      &nbsp;&nbsp;.select('*, cities(*, states(*)), venues(*), artists(*), collectives(*)')<br/>
      &nbsp;&nbsp;.order('date', &#123; ascending: true &#125;)
    </code>
  </section>

</div>
