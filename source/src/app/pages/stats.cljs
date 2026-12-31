(ns app.pages.stats
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :refer [spotlight-card]]
            [app.data :as data]
            [app.util :as util]))

(defui stats-view []
  (let [campaigns (data/get-campaigns)
        total-goal (reduce + 0 (keep :goal-usd campaigns))]
    ($ :div {:class "space-y-6"}
       ($ spotlight-card {:variant :hero :spotlight :gold :radius "rounded-3xl" :padding "p-8"}
          ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8] mb-2"} "Network & Protocol Statistics")
          ($ :p {:class "text-sm text-[#F2EFE8]/75"}
             "Live on-chain metrics, campaign velocity, and verification telemetry."))

       ($ :div {:class "grid grid-cols-2 md:grid-cols-4 gap-4"}
          ($ spotlight-card {:radius "rounded-2xl" :padding "p-6" :spotlight :gold :interactive? true :class "text-center"}
             ($ :div {:class "text-2xl sm:text-3xl font-mono font-bold text-[#D4A574]"} (count campaigns))
             ($ :div {:class "text-xs text-[#F2EFE8]/60 uppercase tracking-widest mt-1"} "Active Campaigns"))
          ($ spotlight-card {:radius "rounded-2xl" :padding "p-6" :spotlight :amber :interactive? true :class "text-center"}
             ($ :div {:class "text-2xl sm:text-3xl font-mono font-bold text-[#D4A574]"}
                (str "$" (util/format-currency total-goal)))
             ($ :div {:class "text-xs text-[#F2EFE8]/60 uppercase tracking-widest mt-1"} "Total Aid Requested"))
          ($ spotlight-card {:radius "rounded-2xl" :padding "p-6" :spotlight :emerald :interactive? true :class "text-center"}
             ($ :div {:class "text-2xl sm:text-3xl font-mono font-bold text-emerald-300"} "100%")
             ($ :div {:class "text-xs text-[#F2EFE8]/60 uppercase tracking-widest mt-1"} "Direct Custody"))
          ($ spotlight-card {:radius "rounded-2xl" :padding "p-6" :spotlight :pearl :interactive? true :class "text-center"}
             ($ :div {:class "text-2xl sm:text-3xl font-mono font-bold text-[#D4A574]"} "0%")
             ($ :div {:class "text-xs text-[#F2EFE8]/60 uppercase tracking-widest mt-1"} "Platform Fee"))))))
