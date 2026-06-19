import { createSignal } from 'solid-js';

export default function MarkdownCompilerForm() {
  const [title, setTitle] = createSignal('');
  const [description, setDescription] = createSignal('');
  const [goal, setGoal] = createSignal('');
  const [isSubmitting, setIsSubmitting] = createSignal(false);

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Construct the payload simulating the GitHub Issue Markdown payload
    const payload = {
      title: title(),
      author: 'Anonymous',
      walletAddress: '0x123...456', // From nanostores in real impl
      signature: '0xabc...def', // From viem in real impl
      goalUsd: parseFloat(goal()),
      priority: 'High',
      topics: ['Emergency'],
      ledger: [{ item: 'Medical Supplies', costUsd: parseFloat(goal()), priorityLevel: 5 }],
      description: description()
    };

    const markdownPayload = `\`\`\`json\n${JSON.stringify(payload, null, 2)}\n\`\`\``;
    
    // Simulate redirection to GitHub new issue
    setTimeout(() => {
      const gitUrl = `https://github.com/arepodesir/helpme/issues/new?title=${encodeURIComponent(title())}&body=${encodeURIComponent(markdownPayload)}&labels=new-campaign`;
      window.open(gitUrl, '_blank');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div class="max-w-3xl mx-auto p-8 bg-white/5 dark:bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"></div>
      
      <h2 class="text-3xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">
        Submit a Funding Request
      </h2>

      <form onSubmit={handleSubmit} class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Campaign Title</label>
          <input 
            type="text" 
            required
            value={title()}
            onInput={(e) => setTitle(e.currentTarget.value)}
            class="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-gray-500 transition-all font-sans"
            placeholder="e.g. Critical Medical Supplies for Community Hospital"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Total Goal (USD)</label>
          <input 
            type="number" 
            required
            value={goal()}
            onInput={(e) => setGoal(e.currentTarget.value)}
            class="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-gray-500 transition-all font-mono"
            placeholder="5000"
          />
        </div>

        <div>
           <label class="block text-sm font-medium text-gray-300 mb-2">Detailed Description</label>
           <textarea 
             required
             rows="5"
             value={description()}
             onInput={(e) => setDescription(e.currentTarget.value)}
             class="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-gray-500 transition-all font-sans"
             placeholder="Explain the need in detail. Markdown is supported."
           />
        </div>

        <div class="pt-6 border-t border-white/10">
          <button 
            type="submit" 
            disabled={isSubmitting()}
            class="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting() ? 'Signing Payload...' : 'Submit via GitHub Protocol'}
          </button>
        </div>
      </form>
    </div>
  );
}
