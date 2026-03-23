import { createSignal, onCleanup } from 'solid-js';

export default function WalletDirector() {
  const [address, setAddress] = createSignal<string | null>(null);
  const [isConnecting, setIsConnecting] = createSignal(false);

  const connectWallet = async () => {
    setIsConnecting(true);
    // Simulate viem connection
    setTimeout(() => {
      setAddress('0x71C...976F');
      setIsConnecting(false);
    }, 1000);
  };

  return (
    <div class="flex items-center space-x-4">
      {address() ? (
        <div class="px-4 py-2 bg-green-500/20 text-green-400 rounded-full border border-green-500/30 backdrop-blur-md shadow-[0_0_15px_rgba(34,197,94,0.3)] font-mono text-sm">
          {address()}
        </div>
      ) : (
        <button
          onClick={connectWallet}
          disabled={isConnecting()}
          class="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-blue-500/50 transform hover:-translate-y-0.5"
        >
          {isConnecting() ? 'Connecting...' : 'Connect Wallet'}
        </button>
      )}
    </div>
  );
}
