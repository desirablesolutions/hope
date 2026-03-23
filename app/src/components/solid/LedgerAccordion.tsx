import { createSignal, For, Show } from 'solid-js';
// Using pure SVG for icons to avoid extra dependency issues in build phase

interface LedgerItem {
    item: string;
    costUsd: number;
    priorityLevel: number;
}

interface Props {
    items: LedgerItem[];
}

export default function LedgerAccordion(props: Props) {
    const [expandedIndex, setExpandedIndex] = createSignal<number | null>(0);
    const [fundedItems, setFundedItems] = createSignal<Record<number, boolean>>({});
    
    // Simulated backer data
    const backers = [
        "0x71C...2a1b", "0x3A2...9e4d", "0x11B...0f8c"
    ];

    const handleFund = (index: number) => {
        setFundedItems(prev => ({ ...prev, [index]: true }));
        // Logic for triggering wallet would go here
    };

    return (
        <div class="space-y-4">
            <h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span class="text-orange-500">✠</span> Mission Ledger Breakdown
            </h2>
            
            <div class="space-y-2">
                <For each={props.items}>
                    {(item, index) => (
                        <div class="glassmorphism overflow-hidden border border-white/5 transition-all duration-300">
                            <button 
                                onClick={() => setExpandedIndex(expandedIndex() === index() ? null : index())}
                                class="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors text-left"
                            >
                                <div class="flex items-center gap-4">
                                    <div class={`w-2 h-2 rounded-full ${item.priorityLevel >= 4 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                                    <span class="font-bold text-gray-200">{item.item}</span>
                                </div>
                                <div class="flex items-center gap-6">
                                    <span class="font-mono text-green-400 font-bold">${item.costUsd}</span>
                                    <div class={`transform transition-transform duration-300 ${expandedIndex() === index() ? 'rotate-180' : ''}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </button>
                            
                            <Show when={expandedIndex() === index()}>
                                <div class="p-5 pt-0 bg-black/20 border-t border-white/5">
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                                        <div>
                                            <p class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Allocated Backers</p>
                                            <div class="flex flex-wrap gap-2">
                                                <For each={backers}>
                                                    {(backer) => (
                                                        <span class="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-gray-400 border border-white/10">
                                                            {backer}
                                                        </span>
                                                    )}
                                                </For>
                                                <span class="px-2 py-1 bg-orange-500/10 rounded text-[10px] font-mono text-orange-400 border border-orange-500/20">
                                                    +12 Others
                                                </span>
                                            </div>
                                        </div>
                                        <div class="flex flex-col justify-end gap-3">
                                            <Show when={!fundedItems()[index()]}>
                                                <button 
                                                    onClick={() => handleFund(index())}
                                                    class="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-lg text-sm transition-all shadow-lg active:scale-95"
                                                >
                                                    Fund Individual Line Item
                                                </button>
                                            </Show>
                                            <Show when={fundedItems()[index()]}>
                                                <div class="w-full py-2 bg-green-500/20 text-green-400 font-bold rounded-lg text-sm text-center border border-green-500/30 flex items-center justify-center gap-2">
                                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                                                    </svg>
                                                    Contribution Pending Verification
                                                </div>
                                            </Show>
                                            <p class="text-[10px] text-gray-500 text-center italic">
                                                Direct ledger funding bypasses platform pooling.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Show>
                        </div>
                    )}
                </For>
            </div>
        </div>
    );
}
