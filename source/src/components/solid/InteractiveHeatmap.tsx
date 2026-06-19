import { createSignal, For } from 'solid-js';

export default function InteractiveHeatmap(props: { priority: string }) {
  // Map priority enum to heatmap color arrays
  const heatmapData = {
    'Low': Array(7).fill(0).map(() => Math.random() * 20),
    'Medium': Array(7).fill(0).map(() => 20 + Math.random() * 30),
    'High': Array(7).fill(0).map(() => 50 + Math.random() * 30),
    'Critical': Array(7).fill(0).map(() => 80 + Math.random() * 20),
  };

  const data = heatmapData[props.priority as keyof typeof heatmapData] || heatmapData['Medium'];

  const getColor = (val: number) => {
    if (val > 80) return 'bg-red-500 shadow-[0_0_10px_#ef4444]';
    if (val > 50) return 'bg-orange-500 shadow-[0_0_8px_#f97316]';
    if (val > 20) return 'bg-yellow-400 shadow-[0_0_6px_#facc15]';
    return 'bg-green-400 shadow-[0_0_4px_#4ade80]';
  };

  return (
    <div class="p-4 bg-black/40 border border-white/5 rounded-2xl backdrop-blur-md">
      <h4 class="text-xs uppercase tracking-widest text-gray-500 mb-4 font-bold">Urgency Heatmap</h4>
      <div class="flex space-x-2 items-end h-24">
        <For each={data}>
          {(val, index) => (
            <div class="flex-1 flex flex-col justify-end group">
              <div class="opacity-0 group-hover:opacity-100 text-center text-xs text-white mb-2 transition-opacity">
                {Math.round(val)}%
              </div>
              <div 
                class={`w-full rounded-t-sm transition-all duration-500 ${getColor(val)}`}
                style={{ height: `${val}%` }}
              ></div>
            </div>
          )}
        </For>
      </div>
      <div class="flex justify-between mt-2 text-[10px] text-gray-600 font-mono">
        <span>Mon</span>
        <span>Sun</span>
      </div>
    </div>
  );
}
