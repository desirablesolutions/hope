(ns app.pages.stats
  (:require [uix.core :as uix :refer [defui $]]
            [app.data :as data]
            [app.util :as util]))

(defui stats-view []
  (let [campaigns (data/get-campaigns)
        total-goal (reduce + 0 (keep :goal-usd campaigns))]
    ($ :div {:class "space-y-6"}
       ($ :div {:class "skeuo-card p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl"}
          ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9] mb-2"} "Network & Protocol Statistics")
          ($ :p {:class "text-sm text-[#E8E4D9]/70"}
             "Live on-chain metrics, campaign velocity, and verification telemetry."))

       ($ :div {:class "grid grid-cols-2 md:grid-cols-4 gap-4"}
          ($ :div {:class "p-6 rounded-2xl bg-[#242825] border border-[#2E4032] text-center shadow-lg"}
             ($ :div {:class "text-2xl sm:text-3xl font-mono font-bold text-[#D4A574]"} (count campaigns))
             ($ :div {:class "text-xs text-[#E8E4D9]/50 uppercase tracking-widest mt-1"} "Active Campaigns"))
          ($ :div {:class "p-6 rounded-2xl bg-[#242825] border border-[#2E4032] text-center shadow-lg"}
             ($ :div {:class "text-2xl sm:text-3xl font-mono font-bold text-[#D4A574]"}
                (str "$" (util/format-currency total-goal)))
             ($ :div {:class "text-xs text-[#E8E4D9]/50 uppercase tracking-widest mt-1"} "Total Aid Requested"))
          ($ :div {:class "p-6 rounded-2xl bg-[#242825] border border-[#2E4032] text-center shadow-lg"}
             ($ :div {:class "text-2xl sm:text-3xl font-mono font-bold text-emerald-400"} "100%")
             ($ :div {:class "text-xs text-[#E8E4D9]/50 uppercase tracking-widest mt-1"} "Direct Custody"))
          ($ :div {:class "p-6 rounded-2xl bg-[#242825] border border-[#2E4032] text-center shadow-lg"}
             ($ :div {:class "text-2xl sm:text-3xl font-mono font-bold text-[#D4A574]"} "0%")
             ($ :div {:class "text-xs text-[#E8E4D9]/50 uppercase tracking-widest mt-1"} "Platform Fee"))))))
