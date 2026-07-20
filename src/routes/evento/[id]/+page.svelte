<script lang="ts">
  import { venues, cities, states, artists, collectives } from '$lib/data/mockData';
  import { 
    Calendar, 
    MapPin, 
    Clock, 
    DollarSign, 
    Users, 
    ShieldAlert, 
    ChevronRight, 
    Share2, 
    ArrowLeft,
    Ticket
  } from '@lucide/svelte';

  // Recebe os dados carregados pela rota (+page.ts)
  let { data } = $props();
  const event = $derived(data.event);

  // --- LOOKUP RELACIONAL ---
  const venue = $derived(venues.find(v => v.id === event.venueId));
  const city = $derived(cities.find(c => c.id === event.cityId));
  const state = $derived(city ? states.find(s => s.id === city.stateId) : null);
  const lineupArtists = $derived(artists.filter(a => event.artistIds.includes(a.id)));
  const lineupCollectives = $derived(collectives.filter(c => event.collectiveIds.includes(c.id)));

  // Formatação de data
  function formatDateString(dateStr: string) {
    const [year, month, day] = dateStr.split('-');
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    const label = date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    // Capitalizar a primeira letra
    return label.charAt(0).toUpperCase() + label.slice(1);
  }
</script>

<svelte:head>
  <title>{event.title} | TemReggae</title>
  <meta name="description" content="Confira os detalhes de {event.title} no dia {event.date}. Localização, lineup e ingressos." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
  
  <!-- Back Button -->
  <a href="/agenda" class="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-main/50 hover:text-accent-gold transition-colors">
    <ArrowLeft size={16} /> Voltar para a Agenda
  </a>

  <!-- GRID PRINCIPAL DE DETALHES -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
    
    <!-- COLUNA DA ESQUERDA: FLYER & IMAGEM (1/3 da tela) -->
    <div class="space-y-6">
      <div class="bg-[#121316] border border-white/5 rounded-3xl overflow-hidden shadow-2xl p-4">
        <img 
          src={event.flyerUrl} 
          alt={event.title} 
          class="w-full h-auto rounded-2xl object-cover shadow-inner border border-white/5"
        />
      </div>

      <!-- Quick Stats Card -->
      <div class="bg-[#121316] border border-white/5 rounded-2xl p-6 space-y-4 shadow-lg">
        <div class="flex items-center justify-between border-b border-white/5 pb-3">
          <span class="text-xs font-display font-black text-main/40 uppercase tracking-wider">Informações Rápidas</span>
          <span class="text-[10px] font-display font-black uppercase text-accent-gold bg-accent-gold/10 px-2 py-0.5 rounded">
            {event.category}
          </span>
        </div>

        <div class="space-y-3">
          <!-- Data -->
          <div class="flex items-center gap-3 text-xs">
            <span class="p-2 bg-primary text-accent-green rounded-lg"><Calendar size={16} /></span>
            <div>
              <span class="block text-[10px] font-bold text-main/40 uppercase">Data</span>
              <span class="text-main font-semibold">{formatDateString(event.date)}</span>
            </div>
          </div>

          <!-- Horário -->
          <div class="flex items-center gap-3 text-xs">
            <span class="p-2 bg-primary text-accent-gold rounded-lg"><Clock size={16} /></span>
            <div>
              <span class="block text-[10px] font-bold text-main/40 uppercase">Horário de Início</span>
              <span class="text-main font-semibold">{event.time}h</span>
            </div>
          </div>

          <!-- Preço -->
          <div class="flex items-center gap-3 text-xs">
            <span class="p-2 bg-primary text-accent-red rounded-lg"><Ticket size={16} /></span>
            <div>
              <span class="block text-[10px] font-bold text-main/40 uppercase">Ingresso / Entrada</span>
              <span class="text-main font-semibold">{event.price || 'Grátis'}</span>
            </div>
          </div>
        </div>

        <button class="w-full mt-4 bg-accent-gold text-primary font-display font-bold text-xs uppercase tracking-wider py-4 rounded-xl hover:bg-white hover:text-primary transition-all duration-300 shadow-lg shadow-accent-gold/10 flex items-center justify-center gap-2">
          <Ticket size={16} /> Garanta sua Entrada
        </button>
      </div>
    </div>

    <!-- COLUNA DA DIREITA: DETALHES, LINEUP & ESPAÇO CULTURAL (2/3 da tela) -->
    <div class="lg:col-span-2 space-y-12">
      
      <!-- Detalhes do Evento -->
      <div class="space-y-6">
        <div class="space-y-2">
          <div class="flex items-center gap-1.5 text-xs font-semibold text-accent-green">
            <MapPin size={14} />
            <span>{city ? city.name : ''} - {state ? state.acronym : ''}</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-display font-black text-main uppercase leading-tight">
            {event.title}
          </h1>
        </div>

        <div class="bg-[#121316] border border-white/5 rounded-2xl p-8 space-y-4 shadow-md">
          <h2 class="text-xs font-display font-bold uppercase tracking-wider text-accent-gold">Descrição da Sessão</h2>
          <p class="text-sm leading-relaxed text-main/80 font-normal">
            {event.description}
          </p>
        </div>
      </div>

      <!-- LINEUP / ARTISTAS ENVOLVIDOS (RELACIONAL) -->
      <div class="space-y-6">
        <h2 class="text-xl font-display font-black text-main uppercase border-b border-white/5 pb-2">
          Line-up / <span class="text-accent-green">Atrações Confirmadas</span>
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Artistas Confirmados -->
          {#each lineupArtists as artist}
            <div class="group bg-[#121316] border border-white/5 hover:border-accent-green/30 rounded-2xl overflow-hidden flex items-center gap-4 p-4 transition-all">
              <div class="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                <img src={artist.photoUrl} alt={artist.name} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div class="flex-grow min-w-0">
                <span class="text-[9px] font-display font-bold uppercase tracking-widest text-accent-green">🎤 Artista</span>
                <h3 class="text-base font-display font-bold text-main group-hover:text-accent-gold transition-colors truncate">
                  {artist.name}
                </h3>
                <a href="/artista/{artist.id}" class="text-[10px] text-accent-gold hover:underline flex items-center gap-0.5 mt-0.5 font-bold uppercase">
                  Ver Perfil Relacional <ChevronRight size={10} />
                </a>
              </div>
            </div>
          {/each}

          <!-- Coletivos/Sound Systems Confirmados -->
          {#each lineupCollectives as collective}
            <div class="group bg-[#121316] border border-white/5 hover:border-accent-gold/30 rounded-2xl overflow-hidden flex items-center gap-4 p-4 transition-all">
              <div class="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                <img src={collective.photoUrl} alt={collective.name} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div class="flex-grow min-w-0">
                <span class="text-[9px] font-display font-bold uppercase tracking-widest text-accent-gold">🔊 Coletivo</span>
                <h3 class="text-base font-display font-bold text-main group-hover:text-accent-gold transition-colors truncate">
                  {collective.name}
                </h3>
                <a href="/coletivo/{collective.id}" class="text-[10px] text-accent-gold hover:underline flex items-center gap-0.5 mt-0.5 font-bold uppercase">
                  Ver Perfil Relacional <ChevronRight size={10} />
                </a>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- LOCAL DO EVENTO / ESPAÇO CULTURAL (RELACIONAL) -->
      {#if venue}
        <div class="space-y-6">
          <h2 class="text-xl font-display font-black text-main uppercase border-b border-white/5 pb-2">
            Localização / <span class="text-accent-gold">Espaço Cultural</span>
          </h2>

          <div class="group bg-[#121316] border border-white/5 rounded-2xl overflow-hidden flex flex-col md:flex-row gap-6 items-stretch shadow-lg">
            <div class="w-full md:w-56 h-48 md:h-auto shrink-0 overflow-hidden relative">
              <img src={venue.photoUrl} alt={venue.name} class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-primary to-transparent"></div>
            </div>

            <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <span class="text-[9px] font-display font-black uppercase text-accent-gold tracking-widest bg-accent-gold/10 px-2 py-0.5 rounded border border-accent-gold/20">
                  Espaço Cultural
                </span>
                <h3 class="text-xl font-display font-bold text-main uppercase">
                  {venue.name}
                </h3>
                <p class="text-xs text-main/50 font-semibold flex items-center gap-1">
                  <MapPin size={12} class="text-accent-green" /> {venue.address}
                </p>
                <p class="text-xs text-main/60 leading-relaxed font-normal pt-1 line-clamp-3">
                  {venue.history}
                </p>
              </div>

              {#if venue.capacity}
                <div class="text-[11px] text-main/40 font-medium border-t border-white/5 pt-3 flex items-center gap-1">
                  Capacidade: <strong>{venue.capacity} pessoas</strong>
                </div>
              {/if}
            </div>
          </div>
        </div>
      {/if}

      <!-- DEVELOPER LOG (SUPABASE EXPLAINED) -->
      <div class="bg-black/30 border border-white/5 rounded-2xl p-4 text-[10px] space-y-2 text-main/30 font-mono">
        <p>// TODO: Query Relacional Supabase no carregamento do evento</p>
        <code class="block text-accent-green leading-relaxed break-all">
          const &#123; data: event &#125; = await supabase<br/>
          &nbsp;&nbsp;.from('events')<br/>
          &nbsp;&nbsp;.select(`*,<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;venues(*),<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;artists(*),<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;collectives(*)<br/>
          &nbsp;&nbsp;`)
        </code>
      </div>

    </div>

  </div>

</div>
