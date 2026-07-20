<script lang="ts">
	import './layout.css';
	import { page } from '$app/stores';
	import favicon from '$lib/assets/favicon.svg';
	import { 
		Menu, 
		X, 
		Calendar, 
		Users, 
		BookOpen, 
		FileText, 
		HelpCircle, 
		Plus, 
		Heart, 
		Volume2, 
		Radio, 
		MapPin 
	} from '@lucide/svelte';

	let { children } = $props();

	// Estado do menu mobile usando Runes do Svelte 5
	let isMobileMenuOpen = $state(false);

	function toggleMobileMenu() {
		isMobileMenuOpen = !isMobileMenuOpen;
	}

	function closeMobileMenu() {
		isMobileMenuOpen = false;
	}

	// Links de navegação principais
	const navLinks = [
		{ href: '/', label: 'Início', icon: Radio },
		{ href: '/agenda', label: 'Agenda Nacional', icon: Calendar },
		{ href: '/#artistas', label: 'Artistas & Coletivos', icon: Users },
		{ href: '/#acervo', label: 'Acervo & Memória', icon: BookOpen },
		{ href: '/#sobre', label: 'Quem Somos', icon: HelpCircle }
	];

	// Patrocinadores fictícios de preservação
	const sponsors = [
		{ name: 'ConexSom', desc: 'Frequência Digital' },
		{ name: 'Beck Vocal', desc: 'Harmonia e Voz' },
		{ name: 'Radiola Web', desc: 'A Voz da Jamaica Brasileira' },
		{ name: 'Pedrada Dub', desc: 'Equipamentos de Som' }
	];
</script>

<svelte:head>
	<title>TemReggae | O Acervo do Reggae Brasileiro</title>
	<meta name="description" content="A principal infraestrutura digital e banco de dados relacional da cultura reggae no Brasil. Agenda, Artistas, Coletivos, Espaços e Acervo." />
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen bg-primary text-main flex flex-col font-sans selection:bg-accent-gold selection:text-primary">
	<!-- HEADER / NAVBAR -->
	<header class="sticky top-0 z-50 border-b border-white/10 bg-primary/90 backdrop-blur-md">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
			<!-- Logo -->
			<a href="/" class="flex items-center gap-2 group" onclick={closeMobileMenu}>
				<span class="text-3xl font-display font-black tracking-wider text-main group-hover:text-accent-gold transition-colors">
					TEM<span class="text-accent-gold">REGGAE</span>
				</span>
				<div class="w-2.5 h-2.5 rounded-full bg-accent-green animate-ping"></div>
			</a>

			<!-- Desktop Nav Links -->
			<nav class="hidden md:flex items-center gap-8">
				{#each navLinks as link}
					{@const Icon = link.icon}
					<a 
						href={link.href} 
						class="flex items-center gap-1.5 text-sm font-medium tracking-wide text-main/80 hover:text-accent-gold transition-colors relative py-2 group"
					>
						<Icon size={16} class="text-accent-green group-hover:text-accent-gold transition-colors" />
						{link.label}
						{#if $page.url.pathname === link.href}
							<span class="absolute bottom-0 left-0 w-full h-0.5 bg-accent-gold"></span>
						{/if}
					</a>
				{/each}
			</nav>

			<!-- Desktop CTA Button -->
			<div class="hidden md:flex items-center gap-4">
				<a 
					href="#colaborar" 
					class="flex items-center gap-2 bg-accent-gold text-primary font-display font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full hover:bg-white hover:text-primary transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-accent-gold/20"
				>
					<Plus size={16} strokeWidth={3} />
					Colaborar
				</a>
			</div>

			<!-- Mobile Menu Button -->
			<button 
				class="md:hidden p-2 text-main hover:text-accent-gold transition-colors focus:outline-none"
				onclick={toggleMobileMenu}
				aria-label="Abrir Menu"
			>
				{#if isMobileMenuOpen}
					<X size={24} />
				{:else}
					<Menu size={24} />
				{/if}
			</button>
		</div>
	</header>

	<!-- MOBILE NAVIGATION DRAWER -->
	{#if isMobileMenuOpen}
		<div class="fixed inset-0 z-40 md:hidden bg-primary/95 flex flex-col pt-24 px-6 animate-fade-in">
			<nav class="flex flex-col gap-6 text-xl font-display font-bold">
				{#each navLinks as link}
					{@const Icon = link.icon}
					<a 
						href={link.href} 
						class="flex items-center gap-3 py-3 border-b border-white/5 text-main/90 hover:text-accent-gold"
						onclick={closeMobileMenu}
					>
						<Icon size={20} class="text-accent-green" />
						{link.label}
					</a>
				{/each}
				
				<a 
					href="#colaborar" 
					class="mt-8 flex items-center justify-center gap-2 bg-accent-gold text-primary font-display font-bold text-sm uppercase tracking-wider py-4 rounded-xl hover:bg-white"
					onclick={closeMobileMenu}
				>
					<Plus size={18} strokeWidth={3} />
					Enviar Evento / Colaborar
				</a>
			</nav>
		</div>
	{/if}

	<!-- MAIN CONTENT -->
	<main class="flex-grow">
		{@render children()}
	</main>

	<!-- FOOTER -->
	<footer id="sobre" class="bg-[#07080a] border-t border-white/10 text-main/70 pt-16 pb-8">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
				<!-- Brand & Mission -->
				<div class="md:col-span-2">
					<span class="text-2xl font-display font-black tracking-wider text-main">
						TEM<span class="text-accent-gold">REGGAE</span>
					</span>
					<p class="mt-4 text-sm leading-relaxed max-w-md text-main/60">
						A principal infraestrutura digital e acervo relacional da cultura reggae no Brasil. 
						Mapeamos artistas, conectamos coletivos, registramos a história das radiolas e 
						mantemos viva a memória dos nossos espaços sagrados de dança e resistência.
					</p>
					<div class="mt-6 flex items-center gap-4 text-xs font-semibold text-accent-green bg-accent-green/10 w-fit px-3 py-1.5 rounded-md border border-accent-green/20">
						<Heart size={14} class="fill-accent-green" />
						Preservando a Memória Cultural desde 2026
					</div>
				</div>

				<!-- Carta de Princípios -->
				<div>
					<h3 class="text-sm font-display font-bold uppercase tracking-wider text-accent-gold mb-4">Carta de Princípios</h3>
					<ul class="space-y-3 text-xs leading-relaxed text-main/60">
						<li>• <strong>Resistência Antirracista:</strong> O reggae é música de luta negra e periférica.</li>
						<li>• <strong>Preservação Histórica:</strong> Catalogação ativa das manifestações regionais.</li>
						<li>• <strong>Democratização do Acesso:</strong> Plataforma aberta, colaborativa e livre.</li>
						<li>• <strong>Respeito ao Tambor:</strong> Valorização dos mestres e das novas gerações de artistas.</li>
					</ul>
				</div>

				<!-- Sponsors -->
				<div>
					<h3 class="text-sm font-display font-bold uppercase tracking-wider text-accent-gold mb-4">Apoio & Parcerias</h3>
					<div class="grid grid-cols-2 gap-3">
						{#each sponsors as sponsor}
							<div class="bg-white/5 border border-white/10 rounded p-2.5 text-center flex flex-col justify-center">
								<span class="text-xs font-bold text-main block">{sponsor.name}</span>
								<span class="text-[10px] text-main/40">{sponsor.desc}</span>
							</div>
						{/each}
					</div>
				</div>
			</div>

			<!-- Divider -->
			<div class="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
				<p>
					&copy; {new Date().getFullYear()} TemReggae. Todos os direitos de memória e cultura preservados aos detentores das obras.
				</p>
				<div class="flex items-center gap-6">
					<a href="#privacidade" class="hover:text-accent-gold transition-colors">Termos</a>
					<a href="#acervo" class="hover:text-accent-gold transition-colors">Carta de Princípios</a>
					<a href="#contato" class="hover:text-accent-gold transition-colors">Fale Conosco</a>
				</div>
			</div>
		</div>
	</footer>
</div>

<style>
	/* Simples transição de fade-in para o menu mobile */
	.animate-fade-in {
		animation: fadeIn 0.2s ease-out forwards;
	}

	@keyframes fadeIn {
		from { opacity: 0; transform: translateY(-10px); }
		to { opacity: 1; transform: translateY(0); }
	}
</style>
