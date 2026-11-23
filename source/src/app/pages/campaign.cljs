(ns app.pages.campaign
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.islands :refer [funding-ledger trust-matrix web3-signer]]
            [app.util :as util]))

(defui campaign-view [{:keys [campaign]}]
  ($ :div {:class "space-y-6"}
     ;; Header Card
     ($ :div {:class "skeuo-card p-6 sm:p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-4"}
        ($ :div {:class "flex flex-wrap items-center justify-between gap-2"}
           ($ :span {:class "px-3 py-1 rounded-full text-xs font-mono uppercase font-bold bg-[#8C3F23]/40 border border-[#8C3F23] text-[#D4A574]"}
              (or (:priority campaign) "Standard"))
           ($ :span {:class "text-xs font-mono text-[#E8E4D9]/50"}
              (str "Published: " (:published-date campaign))))

        ($ :h1 {:class "text-3xl sm:text-4xl font-serif font-black text-[#E8E4D9] leading-tight"}
           (:title campaign))

        ($ :div {:class "flex items-center gap-3 text-xs text-[#E8E4D9]/60"}
           ($ :span (str "Requester: " (:author campaign)))
           ($ :span "•")
           ($ :span (str "Target: $" (util/format-currency (:goal-usd campaign))))))

     ;; Campaign Body
     ($ :div {:class "skeuo-card p-6 sm:p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl leading-relaxed text-sm sm:text-base text-[#E8E4D9]/80 space-y-4"}
        ($ :h3 {:class "font-serif font-bold text-lg text-[#D4A574]"} "Situation & Need")
        ($ :p (:body campaign)))

     ;; Interactive Ledger Island
     ($ funding-ledger {:items (:ledger campaign)
                        :target-usd (:goal-usd campaign)
                        :collected-usd (int (* 0.45 (or (:goal-usd campaign) 10000)))})

     ;; Trust & Verification Matrix Island
     ($ trust-matrix {:verified-by (:verified-by campaign)
                      :signature (:signature campaign)})

     ;; Direct Web3 Transfer Island
     ($ web3-signer {:wallet-address (:wallet-address campaign)
                     :goal-usd (:goal-usd campaign)})))
