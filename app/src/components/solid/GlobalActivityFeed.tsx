import { createSignal, onMount, For } from 'solid-js';

type FeedEvent = {
  id: string;
  message: string;
  time: string;
  type: 'fund' | 'share' | 'new';
};

export default function GlobalActivityFeed() {
  const [events, setEvents] = createSignal<FeedEvent[]>([
    { id: '1', message: 'Anonymous funded Medical Supplies (#C-982)', time: '2m ago', type: 'fund' },
    { id: '2', message: 'A new urgent need was posted in Shelter', time: '15m ago', type: 'new' },
  ]);

  onMount(() => {
    // Simulate WebSocket / PartyKit real-time connections
    setInterval(() => {
      const newEvent: FeedEvent = {
        id: Math.random().toString(),
        message: 'Wallet 0x4f...a1 shared the Kabul Refugee Fund',
        time: 'just now',
        type: 'share'
      };
      setEvents(prev => [newEvent, ...prev].slice(0, 5));
    }, 15000);
  });

  return (
    <div class="w-full bg-black/40 border border-white/5 rounded-2xl p-4 mt-6 backdrop-blur-md">
      <h3 class="flex items-center text-sm font-bold text-gray-300 uppercase tracking-widest mb-4">
        <span class="relative flex h-3 w-3 mr-3 mt-1">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
        </span>
        Live Network
      </h3>
      <div class="flex flex-col space-y-3 overflow-hidden h-48 relative mask-image-b-fade">
        <For each={events()}>
          {(event) => (
             <div class="flex items-start space-x-3 text-sm transition-all duration-500 translate-y-0 opacity-100">
               <div class={`mt-1 h-2 w-2 rounded-full flex-shrink-0 ${event.type === 'fund' ? 'bg-indigo-400 shadow-[0_0_5px_#818cf8]' : event.type === 'new' ? 'bg-red-500 shadow-[0_0_5px_#ef4444]' : 'bg-blue-400'}`}></div>
               <div>
                  <p class="text-gray-300 line-clamp-2">{event.message}</p>
                  <p class="text-xs text-gray-500 mt-0.5">{event.time}</p>
               </div>
             </div>
          )}
        </For>
      </div>
    </div>
  );
}
