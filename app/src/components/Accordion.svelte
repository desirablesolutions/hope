<script>
    import { HOPE_DOMAINS } from '../constants/domains';
    
    export let domains = HOPE_DOMAINS;
    let activeIndex = null;

    function toggle(index) {
        activeIndex = activeIndex === index ? null : index;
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
                <p class="mb-2">There are currently <strong>3 active cases</strong> in need of support within the {domain} domain.</p>
                <div class="media-row mt-4">
                    <a href="#" class="media-link-chip text-xs">Support Domain</a>
                    <a href="#" class="media-link-chip text-xs">View Cases</a>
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
