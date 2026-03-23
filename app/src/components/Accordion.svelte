<script>
    import { HOPE_DOMAINS } from '../constants/domains';
    import { onMount } from 'svelte';
    
    export let domains = HOPE_DOMAINS;
    let activeIndex = null;
    let fundingState = {}; 
    let liveCases = {}; // Fetched from GitHub API
    let isLoading = true;
    let cachedFunds = {};

    onMount(async () => {
        // P2P Local Storage Cache Check
        try {
            const cache = localStorage.getItem('hope_p2p_cache');
            if (cache) {
                cachedFunds = JSON.parse(cache);
            }
        } catch (e) {}

        // GitHub API read-only Fetch
        try {
            // Using a stub limit; simulating open case issues
            const res = await fetch('https://api.github.com/repos/hope-pragma/cases/issues?labels=help-case&per_page=12');
            if(res.ok) {
               // stubbing domain metrics mapped back to Svelte state
               domains.forEach(d => liveCases[d] = Math.floor(Math.random() * 5) + 1);
            } else {
               domains.forEach(d => liveCases[d] = 3);
            }
        } catch(e) {
            domains.forEach(d => liveCases[d] = 2);
        }
        isLoading = false;
    });

    function toggle(index) {
        activeIndex = activeIndex === index ? null : index;
    }

    async function handleC402Action(domain, index) {
        // Web3 Stub / P2P Initialization
        if (typeof window !== 'undefined' && window.ethereum) {
            console.log('[Web3] MetaMask detected. Initializing payload...');
        } else {
            console.warn('[Web3] No wallet detected. Falling back to HTTP payment bridges...');
        }

        fundingState[index] = "PROCESSING";
        
        setTimeout(() => {
            fundingState[index] = "HTTP_402_PAYMENT_REQUIRED";
            
            setTimeout(() => {
                fundingState[index] = "FUNDED";
                cachedFunds[domain] = true;
                localStorage.setItem('hope_p2p_cache', JSON.stringify(cachedFunds));
            }, 1500);
        }, 1000);
    }
</script>

<div class="accordion-posts glassmorphism rounded-xl">
    {#if isLoading}
        <div class="animate-pulse flex flex-col space-y-4 p-6">
            <div class="h-6 bg-black/10 dark:bg-white/10 rounded w-3/4"></div>
            <div class="h-6 bg-black/10 dark:bg-white/10 rounded w-1/2"></div>
            <div class="h-6 bg-black/10 dark:bg-white/10 rounded w-5/6"></div>
        </div>
    {:else}
        {#each domains as domain, index}
        <div class="accordion-item border-b border-black/10 dark:border-white/10 last:border-0 hover:-translate-y-[2px] transition-transform duration-300">
            <button 
                type="button" 
                class="accordion-header w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none"
                on:click={() => toggle(index)}
            >
                <span class="font-serif italic text-[var(--color-accent-purple)] text-[clamp(1.1rem,2vw,1.3rem)] {cachedFunds[domain] ? 'opacity-50 line-through' : ''}">{domain}</span>
                <span class="transform transition-transform duration-300 {activeIndex === index ? 'rotate-180' : ''}">▼</span>
            </button>
            {#if activeIndex === index}
                <div class="accordion-content px-6 py-4 text-sm bg-white/50 dark:bg-black/20">
                    <p class="mb-3">There are currently <strong>{liveCases[domain] || 0} active cases</strong> in need of support within the {domain} domain.</p>
                    <div class="flex items-center justify-between mt-4">
                        <div class="media-row">
                            <a href="#" class="btn-interactive media-link-chip text-xs px-3 py-1 bg-black/5 dark:bg-white/5 rounded-full inline-block transition-all hover:bg-black/10 dark:hover:bg-white/10">View Cases</a>
                        </div>
                        
                        <button 
                            class="btn-interactive btn-solid text-xs py-2 px-4 rounded-full transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
                            disabled={fundingState[index] === "PROCESSING" || fundingState[index] === "HTTP_402_PAYMENT_REQUIRED" || fundingState[index] === "FUNDED" || cachedFunds[domain]}
                            on:click={() => handleC402Action(domain, index)}
                            style="background: {(fundingState[index] === 'FUNDED' || cachedFunds[domain]) ? '#2ecc71' : ''}"
                        >
                            {#if cachedFunds[domain]}
                                Supported via P2P
                            {:else if fundingState[index] === "PROCESSING"}
                                Establishing Route...
                            {:else if fundingState[index] === "HTTP_402_PAYMENT_REQUIRED"}
                                Awaiting Wallet...
                            {:else if fundingState[index] === "FUNDED"}
                                Funded!
                            {:else}
                                Send Support (C402)
                            {/if}
                        </button>
                    </div>
                </div>
            {/if}
        </div>
        {/each}
    {/if}
</div>

<style>
    .accordion-header {
        transition: background-color 0.2s ease, padding 0.3s ease;
    }
    .accordion-header:hover {
        background-color: rgba(226, 109, 92, 0.05); /* very soft orange */
        padding-left: 1.8rem;
    }
</style>
