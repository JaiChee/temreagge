<script lang="ts">
  import { events, coverages, cities, states, venues, artists } from '$lib/data/mockData';
  import { 
    MapPin, 
    Calendar, 
    Camera, 
    ChevronRight, 
    Users, 
    ArrowLeft,
    Clock
  } from '@lucide/svelte';

  // Recebe os dados carregados pela rota (+page.ts)
  let { data } = $props();
  const collective = $derived(data.collective);

  // --- LOOKUP RELACIONAL ---
  
  // 1. Próximos Eventos (data >= '2026-07-20')
  const upcomingEvents = $derived(
    events.filter(e => e.collectiveIds.includes(collective.id) && e.date >= '2026-07-20')
  );

  // 2. Coberturas Passadas (Eventos passados < '2026-07-20' do coletivo que possuem cobertura cadastrada)
  const relatedCoverages = $derived(
    coverages.filter(c => {
      const pe = events.find(e => e.id === c.eventId);
      return pe && pe.collectiveIds.includes(collective.id);
    })
  );

  // Auxiliares para nomes e localizações
  function getCityName(cityId: string) {
    const city = cities.find(c => c.id === cityId);
    const state = states.find(s => s.id === city?.stateId);
    return city && state ? `${city.name} - ${state.acronym}` : 'Brasil';
  }

  function getVenueName(venueId: string) {
    return venues.find(v => v.id === venueId)?.name || 'Espaço Cultural';
  }

  function formatDateString(dateStr: string) {
    const [year, month, day] = dateStr.split('-');
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    const weekday = date.toLocaleDateString('pt-BR', { weekday: 'short' });
    const capitalizedWeekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);
    return `${capitalizedWeekday}, ${day}/${month}`;
  }
</script>

<svelte:head>
  <title>{collective.name} | TemReggae</title>
  <meta name="description" content="Conheça a trajetória histórica, integrantes e próximos bailes do coletivo {collective.name} no acervo digital TemReggae." />
</svelte:head>

<div class="pb-24">
  <!-- BANNER DO COLETIVO -->
  <section class="relative h-[50vh] min-h-[350px] w-full flex items-end">
    <div class="absolute inset-0 z-0">
      <img 
        src={collective.photoUrl} 
        alt={collective.name} 
        class="w-full h-full object-cover filter brightness-45 contrast-105"
      />
      <!-- Gradiente para fusão -->
      <div class="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
    </div>

    <!-- Perfil Banner Info -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
      <div class="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <div class="space-y-4">
          <!-- Categoria e Local -->
          <div class="flex flex-wrap items-center gap-3">
            <span class="bg-accent-gold text-primary text-xs font-display font-black uppercase px-3 py-1 rounded border border-accent-gold/20">
              🔊 Coletivo / Sound System
            </span>
            <div class="flex items-center gap-1.5 text-sm text-main/85 font-semibold bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/5">
              <MapPin size={14} class="text-accent-green" />
              <span>{getCityName(collective.cityId)}</span>
            </div>
          </div>
          
          <!-- Nome -->
          <h1 class="text-4xl sm:text-6xl font-display font-black tracking-tight text-main uppercase">
            {collective.name}
          </h1>
        </div>

        <!-- Social links -->
        {#if collective.instagram}
          <div class="shrink-0 pt-4 md:pt-0">
            <a 
              href={collective.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              class="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-accent-gold text-main hover:text-primary rounded-xl border border-white/10 hover:border-accent-gold transition-all duration-300 font-display font-bold text-xs uppercase tracking-wider shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              Seguir no Instagram
            </a>
          </div>
        {/if}
      </div>
    </div>
  </section>

  <!-- GRID PRINCIPAL -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
    
    <!-- COLUNA DA ESQUERDA: HISTÓRIA E INTEGRANTES (2/3 da tela) -->
    <div class="lg:col-span-2 space-y-12">
      <!-- História -->
      <div class="bg-[#121316] border border-white/5 rounded-2xl p-8 space-y-6 shadow-md">
        <h2 class="text-2xl font-display font-black text-main uppercase border-b border-white/5 pb-3">
          Nossa História & <span class="text-accent-gold">Manifesto</span>
        </h2>
        <p class="text-sm leading-relaxed text-main/80 font-normal whitespace-pre-line">
          {collective.history}
        </p>
      </div>

      <!-- Integrantes / Membros -->
      <div class="bg-[#121316] border border-white/5 rounded-2xl p-8 space-y-6 shadow-md">
        <div class="flex items-center gap-2 border-b border-white/5 pb-3">
          <Users size={20} class="text-accent-green" />
          <h2 class="text-xl font-display font-bold text-main uppercase tracking-wider">
            Corpo de Baile / Integrantes
          </h2>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {#each collective.members as member}
            <div class="bg-primary border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-accent-green/10 border border-accent-green/20 flex items-center justify-center font-display font-bold text-accent-green text-sm shrink-0">
                {member.charAt(0)}
              </div>
              <span class="text-sm font-semibold text-main truncate">{member}</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Coberturas de Eventos Passados -->
      {#if relatedCoverages.length > 0}
        <div class="space-y-6">
          <h2 class="text-2xl font-display font-black text-main uppercase">
            Acervo / <span class="text-accent-red">Coberturas dos Nossos Bailes</span>
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {#each relatedCoverages as coverage}
              <div class="group bg-[#121316] border border-white/5 rounded-2xl overflow-hidden shadow-lg hover:border-accent-red/30 transition-all">
                <div class="relative h-44 overflow-hidden">
                  <img src={coverage.photoGallery[0]} alt={coverage.title} class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div class="absolute inset-0 bg-gradient-to-t from-[#121316] to-transparent"></div>
                  <span class="absolute top-3 left-3 bg-accent-red text-main text-[10px] font-display font-black uppercase px-2 py-1 rounded flex items-center gap-1">
                    <Camera size={10} />
                    FOTOS DO BAILE
                  </span>
                </div>
                <div class="p-5 space-y-3">
                  <span class="text-[10px] text-main/40 font-semibold">{formatDateString(coverage.date)}</span>
                  <h3 class="text-base font-display font-bold text-main group-hover:text-accent-red transition-colors line-clamp-1">
                    {coverage.title}
                  </h3>
                  <div class="flex items-center justify-between text-[10px] text-main/50 pt-2 border-t border-white/5">
                    <span>Fotografia: {coverage.credits}</span>
                    <button class="text-accent-red hover:underline font-bold uppercase">Ver Galeria</button>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      {/if}

    </div>

    <!-- COLUNA DA DIREITA: AGENDA DO COLETIVO (1/3 da tela) -->
    <div class="space-y-8">
      <div class="bg-[#121316] border border-white/5 rounded-2xl p-6 space-y-6 shadow-md">
        <div class="flex items-center gap-2 border-b border-white/5 pb-3">
          <Calendar size={18} class="text-accent-gold" />
          <h2 class="text-lg font-display font-bold text-main uppercase tracking-wider">
            Próximos Bailes
          </h2>
        </div>

        {#if upcomingEvents.length > 0}
          <div class="space-y-4">
            {#each upcomingEvents as event}
              <div class="p-4 bg-primary rounded-xl border border-white/5 hover:border-accent-gold/20 transition-all space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-display font-black uppercase text-accent-gold tracking-wider">{event.category}</span>
                  <span class="text-xs text-accent-green font-semibold">{formatDateString(event.date)}</span>
                </div>
                
                <h3 class="text-sm font-display font-bold text-main line-clamp-1">
                  {event.title}
                </h3>
                
                <div class="flex items-center gap-1 text-[11px] text-main/50">
                  <MapPin size={12} class="text-accent-green" />
                  <span>{getCityName(event.cityId)} • {getVenueName(event.venueId)}</span>
                </div>

                <a 
                  href="/evento/{event.id}" 
                  class="mt-2 w-full text-center block text-[10px] font-display font-black uppercase tracking-wider bg-white/5 hover:bg-accent-gold hover:text-primary text-main py-2 rounded-lg transition-colors border border-white/5"
                >
                  Ver Detalhes do Baile
                </a>
              </div>
            {/each}
          </div>
        {:else}
          <div class="p-8 text-center bg-primary rounded-xl border border-white/5 space-y-2">
            <Calendar size={24} class="mx-auto text-main/20" />
            <p class="text-xs text-main/40 font-medium">
              Nenhum baile futuro agendado no momento.
            </p>
          </div>
        {/if}
      </div>

      <!-- DESENVOLVEDOR LOG -->
      <div class="bg-black/30 border border-white/5 rounded-2xl p-4 text-[10px] space-y-2 text-main/30 font-mono">
        <p>// TODO: Query Relacional Supabase no carregamento do coletivo</p>
        <code class="block text-accent-gold leading-relaxed break-all">
          const &#123; data: collective &#125; = await supabase<br/>
          &nbsp;&nbsp;.from('collectives')<br/>
          &nbsp;&nbsp;.select(`*,<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;events(*),<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;coverages(*)<br/>
          &nbsp;&nbsp;`)
        </code>
      </div>
    </div>

  </section>
</div>
