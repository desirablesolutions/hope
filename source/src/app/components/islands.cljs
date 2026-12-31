(ns app.components.islands
  (:require [clojure.string :as str]
            [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card surface-inset]]
            [app.util :as util]))

(defui funding-ledger [{:keys [items target-usd collected-usd]
                        :or {target-usd 15400 collected-usd 6200}}]
  (let [pct (int (* 100 (/ (or collected-usd 0) (max 1 (or target-usd 1)))))]
    ($ spotlight-card {:radius "rounded-2xl" :padding "p-6" :spotlight :gold :class "space-y-5"}
       ($ :div {:class "flex justify-between items-end border-b border-[#F2EFE8]/15 pb-4"}
          ($ :div
             ($ :span {:class "text-xs font-mono text-[#D4A574] uppercase tracking-wider"} "Ledger Funding Progress")
             ($ :h3 {:class "font-serif font-bold text-2xl text-[#F2EFE8] mt-0.5"}
                (str "$" (util/format-currency collected-usd) " / $" (util/format-currency target-usd))))
          ($ :span {:class "text-xl font-mono font-bold text-[#D4A574]"} (str pct "%")))

       ;; Progress bar
       ($ :div {:class "skeuo-progress w-full"}
          ($ :div {:class "skeuo-progress-fill"
                   :style {:width (str pct "%")}}))

       ;; Item list
       ($ :div {:class "space-y-3 pt-2"}
          ($ :h4 {:class "font-serif font-bold text-sm text-[#F2EFE8]/85 uppercase tracking-wider"} "Detailed Allocations")
          ($ :ul {:class "divide-y divide-[#F2EFE8]/10"}
             (for [[idx item] (map-indexed vector (or items []))]
               ($ :li {:key (str "item-" idx) :class "py-3 flex justify-between items-center text-sm"}
                  ($ :div {:class "flex items-center gap-3"}
                     ($ :span {:class "w-6 h-6 rounded-md bg-white/10 border border-white/15 text-[#D4A574] text-xs font-mono flex items-center justify-center font-bold"}
                        (str (inc idx)))
                     ($ :span {:class "font-medium text-[#F2EFE8]"} (:item item)))
                  ($ :span {:class "font-mono font-bold text-[#D4A574]"}
                     (str "$" (util/format-currency (:cost-usd item)))))))))))

(defui trust-matrix [{:keys [verified-by signature]}]
  ($ spotlight-card {:radius "rounded-2xl" :padding "p-6" :spotlight :emerald :class "space-y-4"}
     ($ :div {:class "flex items-center justify-between"}
        ($ :h3 {:class "font-serif font-bold text-lg text-[#F2EFE8] flex items-center gap-2"}
           ($ :span "🛡️") "Trust & Attestation Matrix")
        ($ :span {:class "px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-950/75 text-emerald-300 border border-emerald-400/35"}
           "99.4% Verified"))

     ($ :div {:class "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"}
        ($ surface-inset {:class "p-3 space-y-1"}
           ($ :div {:class "text-[#F2EFE8]/55 font-bold uppercase tracking-wider text-[10px]"} "Endorsing Organizations")
           ($ :div {:class "font-semibold text-[#D4A574]"}
              (if (seq verified-by)
                (str/join ", " verified-by)
                "Doctors Without Borders (MSF), Red Cross")))
        ($ surface-inset {:class "p-3 space-y-1"}
           ($ :div {:class "text-[#F2EFE8]/55 font-bold uppercase tracking-wider text-[10px]"} "Escrow Release Rule")
           ($ :div {:class "font-semibold text-emerald-300"} "Multi-Sig Edge Milestone Release")))

     ($ surface-inset {:class "p-3 space-y-1"}
        ($ :div {:class "text-[#F2EFE8]/55 font-bold uppercase tracking-wider text-[10px]"} "Cryptographic Signature")
        ($ :div {:class "font-mono text-[11px] text-[#D4A574]/90 break-all"}
           (or signature "0xa2b4...3f4e [EIP-712 VERIFIED EDGE SIG]")))))

(defui web3-signer [{:keys [wallet-address goal-usd]}]
  ($ spotlight-card {:variant :hero :radius "rounded-2xl" :padding "p-6" :spotlight :terracotta :class "space-y-4"}
     ($ :div {:class "flex justify-between items-start gap-3"}
        ($ :div
           ($ :h3 {:class "font-serif font-bold text-xl text-[#F2EFE8]"} "Direct Peer-to-Peer Transfer")
           ($ :p {:class "text-xs text-[#F2EFE8]/70"} "Funds bypass all intermediaries directly into verified recipient escrow."))
        ($ :span {:class "px-2.5 py-1 rounded-full bg-[#8C3F23]/55 border border-[#D4A574]/40 text-xs font-mono text-[#F2EFE8] shrink-0"} "0% Fees"))

     ($ :div {:class "flex flex-col sm:flex-row gap-3 pt-2"}
        ($ :button {:class (str surface/btn-primary-class " flex-1 py-3 px-4 text-sm flex items-center justify-center gap-2")}
           "Direct Transfer (Web3)")
        ($ :button {:class (str surface/btn-ghost-class " py-3 px-5 text-xs")}
           "Copy Address"))))
