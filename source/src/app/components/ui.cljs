(ns app.components.ui
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card surface-pill]]
            [app.util :as util]))

(defui network-status []
  ($ surface-pill {:class "px-3 py-1.5 text-xs font-mono text-[#D4A574]"}
     ($ :span {:class "w-2 h-2 rounded-full bg-emerald-400 animate-pulse"})
     ($ :span "HOPE Mainnet • Block 1,842,910")))

(defui live-request-card [{:keys [campaign]}]
  (let [priority (:priority campaign)
        priority-class (case priority
                         "Critical" "bg-red-950/70 text-red-200 border-red-400/35"
                         "High" "bg-amber-950/70 text-amber-200 border-amber-400/35"
                         "Medium" "bg-yellow-950/70 text-yellow-200 border-yellow-400/35"
                         "bg-emerald-950/70 text-emerald-200 border-emerald-400/35")]
    ($ spotlight-card
       {:spotlight (surface/priority->spotlight priority)
        :interactive? true
        :radius "rounded-2xl"
        :padding "p-5"
        :class "flex flex-col justify-between"}
       ($ :div {:class "space-y-3"}
          ($ :div {:class "flex justify-between items-start gap-2"}
             ($ :span {:class (str "px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold border " priority-class)}
                (or priority "Standard"))
             ($ :span {:class "text-xs font-mono text-[#D4A574] font-bold"}
                (str "$" (util/format-currency (:goal-usd campaign)))))
          ($ :h3 {:class "font-serif font-bold text-lg text-[#F2EFE8] line-clamp-2 hover:text-[#D4A574] transition-colors"}
             ($ :a {:href (str "/campaign/" (:slug campaign))} (:title campaign)))
          ($ :p {:class "text-xs text-[#F2EFE8]/70 line-clamp-3 leading-relaxed"} (:body campaign)))

       ($ :div {:class "mt-4 pt-3 border-t border-[#F2EFE8]/15 flex items-center justify-between text-xs text-[#F2EFE8]/60"}
          ($ :span (str "By " (:author campaign)))
          ($ :a {:href (str "/campaign/" (:slug campaign))
                 :class "font-semibold text-[#D4A574] hover:underline flex items-center gap-1"}
             "Details →")))))

(defui urgent-requests-list [{:keys [campaigns]}]
  ($ :div {:class "space-y-4"}
     ($ :div {:class "flex justify-between items-center"}
        ($ :h2 {:class "text-xl font-serif font-bold text-[#F2EFE8] flex items-center gap-2"}
           ($ :span {:class "text-[#D4A574]"} "🔥")
           "Urgent Humanitarian Needs")
        ($ :a {:href "/requests" :class "text-xs text-[#D4A574] hover:underline"} "View all requests →"))
     ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
        (for [c (take 4 campaigns)]
          ($ live-request-card {:key (:slug c) :campaign c})))))
