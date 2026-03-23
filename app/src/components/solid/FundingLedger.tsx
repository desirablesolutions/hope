import { createSignal, For } from 'solid-js';

type LedgerItem = {
  item: string;
  costUsd: number;
  priorityLevel: number;
};

export default function FundingLedger(props: { items: LedgerItem[] }) {
  const [showCrypto, setShowCrypto] = createSignal(false);
  
  // Fake oracle conversion rate
  const ethPrice = 3200;

  return (
    <div class="w-full bg-white/5 dark:bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl p-6 mt-8 shadow-2xl">
      <div class="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
        <h3 class="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          Funding Ledger
        </h3>
        <label class="flex items-center cursor-pointer">
          <div class="relative">
            <input type="checkbox" class="sr-only" onChange={(e) => setShowCrypto(e.target.checked)} />
            <div class={`block w-14 h-8 rounded-full transition-colors ${showCrypto() ? 'bg-indigo-500' : 'bg-gray-600'}`}></div>
            <div class={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${showCrypto() ? 'transform translate-x-6' : ''}`}></div>
          </div>
          <span class="ml-3 text-sm font-medium text-gray-300">Show in ETH</span>
        </label>
      </div>

      <div class="space-y-4">
        <For each={props.items}>
          {(item) => (
            <div class="group flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-indigo-500/30 transition-all duration-300 relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div class="relative z-10 flex items-center space-x-4">
                <div class={`w-3 h-3 rounded-full shadow-[0_0_10px_currentColor] ${item.priorityLevel > 3 ? 'text-red-500 bg-red-500' : item.priorityLevel > 1 ? 'text-yellow-500 bg-yellow-500' : 'text-green-500 bg-green-500'}`}></div>
                <span class="text-lg font-medium text-gray-100">{item.item}</span>
              </div>
              <div class="relative z-10 text-right">
                <span class="text-xl font-bold font-mono text-indigo-300">
                  {showCrypto() ? `Ξ ${(item.costUsd / ethPrice).toFixed(4)}` : `$${item.costUsd}`}
                </span>
                <button class="ml-6 px-4 py-2 bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-200 border border-indigo-500/30 rounded-lg transition-all">
                  Fund this
                </button>
              </div>
            </div>
          )}
        </For>
      </div>
    </div>
  );
}
