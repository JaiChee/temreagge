<script lang="ts">
  import { events, newsArticles, coverages, cities, states, venues, collectives } from '$lib/data/mockData';
  import { 
    MapPin, 
    Calendar, 
    BookOpen, 
    Camera, 
    ChevronRight, 
    ExternalLink, 
    Clock,
    UserCheck,
    Volume2
  } from '@lucide/svelte';

  // Recebe os dados carregados pela rota (+page.ts)
  let { data } = $props();
  const artist = $derived(data.artist);

  // --- LOOKUP RELACIONAL ---
  
  // 1. Próximos Eventos (data >= '2026-07-20')
  const upcomingEvents = $derived(
    events.filter(e => e.artistIds.includes(artist.id) && e.date >= '2026-07-20')
  );

  // 2. Notícias Relacionadas
  const relatedNews = $derived(
    newsArticles.filter(n => n.relatedArtistIds.includes(artist.id))
  );

  // 3. Coberturas Passadas (Eventos passados < '2026-07-20' do artista que possuem cobertura cadastrada)
  const relatedCoverages = $derived(
    coverages.filter(c => {
      const pe = events.find(e => e.id === c.eventId);
      return pe && pe.artistIds.includes(artist.id);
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
  <title>{artist.name} | TemReggae</title>
  <meta name="description" content="Conheça a biografia, histórico, agenda de shows e coberturas de {artist.name} no acervo digital TemReggae." />
</svelte:head>

<div class="pb-24">
  <!-- BANNER DO ARTISTA -->
  <section class="relative h-[55vh] min-h-[350px] w-full flex items-end">
    <div class="absolute inset-0 z-0">
      <img 
        src={artist.photoUrl} 
        alt={artist.name} 
        class="w-full h-full object-cover filter brightness-40 contrast-110"
      />
      <!-- Gradiente forte para fusão com o fundo escuro -->
      <div class="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
    </div>

    <!-- Perfil Banner Info -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
      <div class="flex flex-col md:flex-row items-start md:items-end gap-6">
        <div class="space-y-4 flex-grow">
          <!-- Categoria e Local -->
          <div class="flex flex-wrap items-center gap-3">
            <span class="bg-accent-green text-main text-xs font-display font-black uppercase px-3 py-1 rounded border border-accent-green/20">
              🎤 Artista / Banda
            </span>
            <div class="flex items-center gap-1.5 text-sm text-main/80 font-semibold bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">
              <MapPin size={14} class="text-accent-gold" />
              <span>{getCityName(artist.cityId)}</span>
            </div>
          </div>
          
          <!-- Nome -->
          <h1 class="text-4xl sm:text-6xl font-display font-black tracking-tight text-main uppercase">
            {artist.name}
          </h1>

          <!-- Bio Curta -->
          <p class="text-base text-main/80 max-w-3xl leading-relaxed">
            {artist.bio}
          </p>
        </div>

        <!-- Social Links / Streaming -->
        <div class="flex flex-wrap gap-3 shrink-0 pt-4 md:pt-0">
          {#if artist.instagram}
            <a 
              href={artist.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              class="p-3 bg-white/5 hover:bg-accent-gold text-main hover:text-primary rounded-xl border border-white/10 hover:border-accent-gold transition-all duration-300 shadow-md flex items-center justify-center"
              title="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          {/if}
          {#if artist.spotify}
            <a 
              href={artist.spotify} 
              target="_blank" 
              rel="noopener noreferrer" 
              class="p-3 bg-white/5 hover:bg-[#1DB954] text-main hover:text-white rounded-xl border border-white/10 hover:border-[#1DB954] transition-all duration-300 shadow-md flex items-center justify-center"
              title="Spotify"
            >
              <!-- Usando Volume2 como alternativa se o Spotify não estiver em lucide, ou podemos usar o icone Music -->
              <Volume2 size={20} />
            </a>
          {/if}
          {#if artist.youtube}
            <a 
              href={artist.youtube} 
              target="_blank" 
              rel="noopener noreferrer" 
              class="p-3 bg-white/5 hover:bg-accent-red text-main hover:text-white rounded-xl border border-white/10 hover:border-accent-red transition-all duration-300 shadow-md flex items-center justify-center"
              title="YouTube"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
            </a>
          {/if}
        </div>
      </div>
    </div>
  </section>

  <!-- GRID PRINCIPAL DE INFORMAÇÕES RELACIONAIS -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
    
    <!-- COLUNA DA ESQUERDA: BIOGRAFIA E TRAJETÓRIA HISTÓRICA (2/3 da tela) -->
    <div class="lg:col-span-2 space-y-12">
      <!-- Trajetória Histórica -->
      <div class="bg-[#121316] border border-white/5 rounded-2xl p-8 space-y-6">
        <h2 class="text-2xl font-display font-black text-main uppercase border-b border-white/5 pb-3">
          Histórico & <span class="text-accent-gold">Relevância</span>
        </h2>
        <div class="text-sm leading-relaxed text-main/80 space-y-4 whitespace-pre-line font-normal">
          {artist.history}
        </div>
        
        <div class="flex items-center gap-2 text-xs text-accent-green font-semibold bg-accent-green/5 border border-accent-green/10 p-3 rounded-lg w-fit">
          <UserCheck size={14} />
          <span>Perfil Validado pela Curadoria TemReggae</span>
        </div>
      </div>

      <!-- Notícias Relacionadas (Na Mídia) -->
      {#if relatedNews.length > 0}
        <div class="space-y-6">
          <h2 class="text-2xl font-display font-black text-main uppercase">
            Na Mídia / <span class="text-accent-green">Notícias Citadas</span>
          </h2>
          <div class="grid grid-cols-1 gap-6">
            {#each relatedNews as article}
              <div class="group bg-[#121316] border border-white/5 hover:border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 transition-all">
                <div class="w-full sm:w-40 h-28 rounded-lg overflow-hidden shrink-0">
                  <img src={article.imageUrl} alt={article.title} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div class="flex-grow flex flex-col justify-between space-y-2">
                  <div class="space-y-1">
                    <span class="text-[10px] text-accent-gold font-display font-black uppercase tracking-wider">{article.category}</span>
                    <h3 class="text-lg font-display font-bold text-main group-hover:text-accent-gold transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p class="text-xs text-main/60 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  
                  <div class="flex items-center justify-between text-[11px] text-main/40 pt-2">
                    <span>Autor: {article.author}</span>
                    <a href="#artigo/{article.id}" class="text-accent-gold hover:underline flex items-center gap-1 font-semibold">
                      Ler Artigo <ChevronRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      {/if}

      <!-- Coberturas de Eventos Passados (Memória) -->
      {#if relatedCoverages.length > 0}
        <div class="space-y-6">
          <h2 class="text-2xl font-display font-black text-main uppercase">
            Acervo / <span class="text-accent-red">Coberturas Passadas</span>
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {#each relatedCoverages as coverage}
              <div class="group bg-[#121316] border border-white/5 rounded-2xl overflow-hidden shadow-lg hover:border-accent-red/30 transition-all">
                <div class="relative h-44 overflow-hidden">
                  <img src={coverage.photoGallery[0]} alt={coverage.title} class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div class="absolute inset-0 bg-gradient-to-t from-[#121316] to-transparent"></div>
                  <span class="absolute top-3 left-3 bg-accent-red text-main text-[10px] font-display font-black uppercase px-2 py-1 rounded flex items-center gap-1">
                    <Camera size={10} />
                    FOTOS
                  </span>
                </div>
                <div class="p-5 space-y-3">
                  <span class="text-[10px] text-main/40 font-semibold">{formatDateString(coverage.date)}</span>
                  <h3 class="text-base font-display font-bold text-main group-hover:text-accent-red transition-colors line-clamp-1">
                    {coverage.title}
                  </h3>
                  <div class="flex items-center justify-between text-[10px] text-main/50 pt-2 border-t border-white/5">
                    <span>Fotografia: {coverage.credits}</span>
                    <button class="text-accent-red hover:underline font-bold uppercase">Ver Álbum</button>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </div>

    <!-- COLUNA DA DIREITA: AGENDA E SHOWS FUTUROS (1/3 da tela) -->
    <div class="space-y-8">
      <div class="bg-[#121316] border border-white/5 rounded-2xl p-6 space-y-6">
        <div class="flex items-center gap-2 border-b border-white/5 pb-3">
          <Calendar size={18} class="text-accent-gold" />
          <h2 class="text-lg font-display font-bold text-main uppercase tracking-wider">
            Agenda de Shows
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
                  Ver Detalhes do Evento
                </a>
              </div>
            {/each}
          </div>
        {:else}
          <div class="p-8 text-center bg-primary rounded-xl border border-white/5 space-y-2">
            <Calendar size={24} class="mx-auto text-main/20" />
            <p class="text-xs text-main/40 font-medium">
              Nenhum show futuro agendado no momento.
            </p>
          </div>
        {/if}
      </div>

      <!-- DESENVOLVEDOR SUPABASE LOG -->
      <div class="bg-black/30 border border-white/5 rounded-2xl p-4 text-[10px] space-y-2 text-main/30 font-mono">
        <p>// TODO: Query Relacional Supabase</p>
        <code class="block text-accent-green leading-relaxed break-all">
          const &#123; data: artist &#125; = await supabase<br/>
          &nbsp;&nbsp;.from('artists')<br/>
          &nbsp;&nbsp;.select(`*,<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;events(*, venues(*)),<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;news_articles(*)<br/>
          &nbsp;&nbsp;`)
        </code>
      </div>
    </div>
  </section>
</div>
