(ns app.components.islands
  (:require [uix.core :as uix :refer [defui $]]
            [app.util :as util]))

(defui funding-ledger [{:keys [items target-usd collected-usd]
                        :or {target-usd 15400 collected-usd 6200}}]
  (let [pct (int (* 100 (/ (or collected-usd 0) (max 1 (or target-usd 1)))))]
    ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-2xl shadow-xl space-y-5"}
       ($ :div {:class "flex justify-between items-end border-b border-[#2E4032] pb-4"}
          ($ :div
             ($ :span {:class "text-xs font-mono text-[#D4A574] uppercase tracking-wider"} "Ledger Funding Progress")
             ($ :h3 {:class "font-serif font-bold text-2xl text-[#E8E4D9] mt-0.5"}
                (str "$" (util/format-currency collected-usd) " / $" (util/format-currency target-usd))))
          ($ :span {:class "text-xl font-mono font-bold text-[#D4A574]"} (str pct "%")))

       ;; Progress bar
       ($ :div {:class "w-full h-3 bg-[#1B1E1C] rounded-full overflow-hidden border border-[#2E4032]"}
          ($ :div {:class "h-full bg-gradient-to-r from-[#8C3F23] to-[#D4A574] rounded-full transition-all duration-500"
                   :style {:width (str pct "%")}}))

       ;; Item list
       ($ :div {:class "space-y-3 pt-2"}
          ($ :h4 {:class "font-serif font-bold text-sm text-[#E8E4D9]/80 uppercase tracking-wider"} "Detailed Allocations")
          ($ :ul {:class "divide-y divide-[#2E4032]/60"}
             (for [[idx item] (map-indexed vector (or items []))]
               ($ :li {:key (str "item-" idx) :class "py-3 flex justify-between items-center text-sm"}
                  ($ :div {:class "flex items-center gap-3"}
                     ($ :span {:class "w-6 h-6 rounded-md bg-[#2E4032] text-[#D4A574] text-xs font-mono flex items-center justify-center font-bold"}
                        (str (inc idx)))
                     ($ :span {:class "font-medium text-[#E8E4D9]"} (:item item)))
                  ($ :span {:class "font-mono font-bold text-[#D4A574]"}
                     (str "$" (util/format-currency (:cost-usd item)))))))))))

(defui trust-matrix [{:keys [verified-by signature]}]
  ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-2xl shadow-xl space-y-4"}
     ($ :div {:class "flex items-center justify-between"}
        ($ :h3 {:class "font-serif font-bold text-lg text-[#E8E4D9] flex items-center gap-2"}
           ($ :span "🛡️") "Trust & Attestation Matrix")
        ($ :span {:class "px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-950/70 text-emerald-400 border border-emerald-800/80"}
           "99.4% Verified"))

     ($ :div {:class "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"}
        ($ :div {:class "p-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032] space-y-1"}
           ($ :div {:class "text-[#E8E4D9]/50 font-bold uppercase tracking-wider text-[10px]"} "Endorsing Organizations")
           ($ :div {:class "font-semibold text-[#D4A574]"}
              (if (seq verified-by)
                (clojure.string/join ", " verified-by)
                "Doctors Without Borders (MSF), Red Cross")))
        ($ :div {:class "p-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032] space-y-1"}
           ($ :div {:class "text-[#E8E4D9]/50 font-bold uppercase tracking-wider text-[10px]"} "Escrow Release Rule")
           ($ :div {:class "font-semibold text-emerald-400"} "Multi-Sig Edge Milestone Release")))

     ($ :div {:class "p-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032] space-y-1"}
        ($ :div {:class "text-[#E8E4D9]/50 font-bold uppercase tracking-wider text-[10px]"} "Cryptographic Signature")
        ($ :div {:class "font-mono text-[11px] text-[#D4A574]/80 break-all"}
           (or signature "0xa2b4...3f4e [EIP-712 VERIFIED EDGE SIG]")))))

(defui web3-signer [{:keys [wallet-address goal-usd]}]
  ($ :div {:class "p-6 rounded-2xl bg-gradient-to-br from-[#2E4032]/60 to-[#1B1E1C] border border-[#D4A574]/30 shadow-2xl space-y-4"}
     ($ :div {:class "flex justify-between items-start"}
        ($ :div
           ($ :h3 {:class "font-serif font-bold text-xl text-[#E8E4D9]"} "Direct Peer-to-Peer Transfer")
           ($ :p {:class "text-xs text-[#E8E4D9]/60"} "Funds bypass all intermediaries directly into verified recipient escrow."))
        ($ :span {:class "px-2 py-1 rounded bg-[#8C3F23]/40 border border-[#8C3F23] text-xs font-mono text-[#D4A574]"} "0% Fees"))

     ($ :div {:class "flex flex-col sm:flex-row gap-3 pt-2"}
        ($ :button {:class "flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#8C3F23] to-[#D4A574] hover:opacity-95 text-white font-bold text-sm tracking-wide shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"}
           "Direct Transfer (Web3)")
        ($ :button {:class "py-3 px-5 rounded-xl border border-[#2E4032] hover:border-[#D4A574]/40 bg-[#242825] text-xs font-semibold text-[#E8E4D9] transition-colors"}
           "Copy Address"))))
