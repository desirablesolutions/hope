export default function TrustMatrix(props: { score: number }) {
  // Simple representation for now. A real one maps a radar chart natively with D3 or Chart.js
  const getGradient = (score: number) => {
    if (score > 80) return 'from-green-500 to-emerald-700 shadow-green-500/50';
    if (score > 50) return 'from-yellow-400 to-orange-500 shadow-yellow-500/50';
    return 'from-red-500 to-rose-700 shadow-red-500/50';
  };

  return (
    <div class="flex items-center space-x-4 p-4 bg-black/30 border border-white/5 rounded-2xl backdrop-blur-md">
       <div class="relative w-16 h-16 flex items-center justify-center">
          <svg class="w-full h-full transform -rotate-90">
             <circle cx="32" cy="32" r="28" class="stroke-current text-white/10" stroke-width="6" fill="transparent" />
             <circle 
               cx="32" 
               cy="32" 
               r="28" 
               class={`stroke-current text-transparent bg-clip-text`} 
               stroke-width="6" 
               fill="transparent" 
               stroke-dasharray={`${props.score * 1.75} 175`} 
             />
          </svg>
          <div class="absolute text-xl font-bold font-mono text-white/90">
            {props.score}
          </div>
       </div>
       <div>
         <h4 class="text-sm font-semibold uppercase tracking-wider text-gray-400">Trust Score</h4>
         <p class="text-xs text-gray-500 mt-1">Based on on-chain history</p>
       </div>
    </div>
  );
}
