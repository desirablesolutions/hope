(ns app.components.ui
  (:require [uix.core :as uix :refer [defui $]]
            [app.util :as util]))

(defui network-status []
  ($ :div {:class "flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2E4032]/40 border border-[#2E4032] text-xs font-mono text-[#D4A574]"}
     ($ :span {:class "w-2 h-2 rounded-full bg-emerald-400 animate-pulse"})
     ($ :span "HOPE Mainnet • Block 1,842,910")))

(defui live-request-card [{:keys [campaign]}]
  (let [priority-class (case (:priority campaign)
                         "Critical" "bg-red-950/60 text-red-300 border-red-700/60"
                         "High" "bg-amber-950/60 text-amber-300 border-amber-700/60"
                         "Medium" "bg-yellow-950/60 text-yellow-300 border-yellow-700/60"
                         "bg-emerald-950/60 text-emerald-300 border-emerald-700/60")]
    ($ :div {:class "p-5 rounded-2xl bg-[#242825] border border-[#2E4032] hover:border-[#D4A574]/50 transition-all shadow-lg flex flex-col justify-between"}
       ($ :div {:class "space-y-3"}
          ($ :div {:class "flex justify-between items-start gap-2"}
             ($ :span {:class (str "px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold border " priority-class)}
                (or (:priority campaign) "Standard"))
             ($ :span {:class "text-xs font-mono text-[#D4A574] font-bold"}
                (str "$" (util/format-currency (:goal-usd campaign)))))
          ($ :h3 {:class "font-serif font-bold text-lg text-[#E8E4D9] line-clamp-2 hover:text-[#D4A574] transition-colors"}
             ($ :a {:href (str "/campaign/" (:slug campaign))} (:title campaign)))
          ($ :p {:class "text-xs text-[#E8E4D9]/60 line-clamp-3 leading-relaxed"} (:body campaign)))

       ($ :div {:class "mt-4 pt-3 border-t border-[#2E4032] flex items-center justify-between text-xs text-[#E8E4D9]/50"}
          ($ :span (str "By " (:author campaign)))
          ($ :a {:href (str "/campaign/" (:slug campaign))
                 :class "font-semibold text-[#D4A574] hover:underline flex items-center gap-1"}
             "Details →")))))

(defui urgent-requests-list [{:keys [campaigns]}]
  ($ :div {:class "space-y-4"}
     ($ :div {:class "flex justify-between items-center"}
        ($ :h2 {:class "text-xl font-serif font-bold text-[#E8E4D9] flex items-center gap-2"}
           ($ :span {:class "text-[#8C3F23]"} "🔥")
           "Urgent Humanitarian Needs")
        ($ :a {:href "/requests" :class "text-xs text-[#D4A574] hover:underline"} "View all requests →"))
     ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
        (for [c (take 4 campaigns)]
          ($ live-request-card {:key (:slug c) :campaign c})))))
