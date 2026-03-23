<script>
    import { HOPE_DOMAINS } from '../constants/domains';
    
    export let domains = HOPE_DOMAINS;
    let activeIndex = null;
    let fundingState = {}; // Tracks C402 status per domain

    function toggle(index) {
        activeIndex = activeIndex === index ? null : index;
    }

    async function handleC402Action(domain, index) {
        // Mock C402 Payment Required Logic
        fundingState[index] = "PROCESSING";
        console.log(`[C402] Initializing decentralized payment route for domain: ${domain}`);
        
        // Simulating HTTP 402 Payment Required challenge
        setTimeout(() => {
            fundingState[index] = "HTTP_402_PAYMENT_REQUIRED";
            
            setTimeout(() => {
                // Simulate successful transaction
                fundingState[index] = "FUNDED";
            }, 1500);
        }, 1000);
    }
</script>

<div class="accordion-posts glassmorphism rounded-xl">
    {#each domains as domain, index}
    <div class="accordion-item border-b border-black/10 dark:border-white/10 last:border-0">
        <button 
            type="button" 
            class="accordion-header w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none"
            on:click={() => toggle(index)}
        >
            <span class="font-serif italic text-[var(--color-accent-purple)] text-lg">{domain}</span>
            <span class="transform transition-transform {activeIndex === index ? 'rotate-180' : ''}">▼</span>
        </button>
        {#if activeIndex === index}
            <div class="accordion-content px-6 py-4 text-sm bg-white/50 dark:bg-black/20">
                <p class="mb-3">There are currently <strong>active cases</strong> in need of support within the {domain} domain.</p>
                <div class="flex items-center justify-between mt-4">
                    <div class="media-row">
                        <a href="#" class="media-link-chip text-xs">View Cases</a>
                    </div>
                    
                    <!-- C402 Action Primitive -->
                    <button 
                        class="btn-solid text-xs py-2 px-4 rounded-full transition-transform hover:scale-105 active:scale-95"
                        disabled={fundingState[index] === "PROCESSING" || fundingState[index] === "FUNDED"}
                        on:click={() => handleC402Action(domain, index)}
                        style="background: {fundingState[index] === 'FUNDED' ? '#2ecc71' : ''}"
                    >
                        {#if fundingState[index] === "PROCESSING"}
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
</div>

<style>
    .accordion-header {
        transition: background-color 0.2s ease;
    }
    .accordion-header:hover {
        background-color: rgba(226, 109, 92, 0.05); /* very soft orange */
    }
</style>
