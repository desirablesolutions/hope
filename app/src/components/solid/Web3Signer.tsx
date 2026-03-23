import { createSignal } from 'solid-js';

export default function Web3Signer(props: { onSign: (signature: string) => void }) {
  const [isSigning, setIsSigning] = createSignal(false);
  const [signature, setSignature] = createSignal<string | null>(null);

  const signMessage = async () => {
    setIsSigning(true);
    // Simulate viem signing process
    setTimeout(() => {
      const sig = '0x123abc456def789...signature';
      setSignature(sig);
      props.onSign(sig);
      setIsSigning(false);
    }, 1200);
  };

  return (
    <div class="mb-4 p-4 border border-indigo-500/30 bg-indigo-500/10 rounded-xl relative overflow-hidden backdrop-blur-md">
       <div class="flex flex-col space-y-3">
         <div class="flex items-center justify-between">
            <h4 class="text-sm font-semibold text-indigo-300">Cryptographic Proof</h4>
            <div class={`w-2 h-2 rounded-full ${signature() ? 'bg-green-400 shadow-[0_0_10px_#4ade80]' : 'bg-red-400 shadow-[0_0_10px_#f87171]'}`}></div>
         </div>
         <p class="text-xs text-gray-400">
           Sign this payload to prove you hold the private keys to the receiving address. This prevents spoofing.
         </p>
         
         {!signature() ? (
           <button 
             onClick={signMessage} 
             disabled={isSigning()}
             type="button"
             class="px-4 py-2 mt-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
           >
             {isSigning() ? 'Awaiting Wallet...' : 'Sign Message'}
           </button>
         ) : (
           <div class="mt-2 text-xs font-mono break-all text-green-400 bg-black/40 p-2 rounded-md border border-green-500/20">
             {signature()}
           </div>
         )}
       </div>
    </div>
  );
}
