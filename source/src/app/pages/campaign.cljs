(ns app.pages.campaign
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.islands :refer [funding-ledger trust-matrix web3-signer]]
            [app.components.surface :as surface :refer [spotlight-card]]
            [app.util :as util]))

(defui campaign-view [{:keys [campaign]}]
  ($ :div {:class "space-y-6"}
     ;; Header Card
     ($ spotlight-card {:variant :hero :spotlight (surface/priority->spotlight (:priority campaign))
                        :radius "rounded-3xl" :padding "p-6 sm:p-8" :class "space-y-4"}
        ($ :div {:class "flex flex-wrap items-center justify-between gap-2"}
           ($ :span {:class "px-3 py-1 rounded-full text-xs font-mono uppercase font-bold bg-[#8C3F23]/55 border border-[#D4A574]/45 text-[#F2EFE8]"}
              (or (:priority campaign) "Standard"))
           ($ :span {:class "text-xs font-mono text-[#F2EFE8]/60"}
              (str "Published: " (:published-date campaign))))

        ($ :h1 {:class "text-3xl sm:text-4xl font-serif font-black text-[#F2EFE8] leading-tight"}
           (:title campaign))

        ($ :div {:class "flex items-center gap-3 text-xs text-[#F2EFE8]/70"}
           ($ :span (str "Requester: " (:author campaign)))
           ($ :span "•")
           ($ :span (str "Target: $" (util/format-currency (:goal-usd campaign))))))

     ;; Campaign Body
     ($ spotlight-card {:radius "rounded-3xl" :padding "p-6 sm:p-8" :spotlight :pearl
                        :class "leading-relaxed text-sm sm:text-base text-[#F2EFE8]/85 space-y-4"}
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
