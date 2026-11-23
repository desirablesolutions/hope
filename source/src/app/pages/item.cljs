(ns app.pages.item
  (:require [uix.core :as uix :refer [defui $]]
            [app.util :as util]))

(defui item-view [{:keys [item campaign index]}]
  ($ :div {:class "space-y-6"}
     ($ :div {:class "skeuo-card p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-4"}
        ($ :div {:class "flex items-center gap-2 text-xs font-mono text-[#D4A574]"}
           ($ :a {:href (str "/campaign/" (:slug campaign)) :class "hover:underline"} (:title campaign))
           ($ :span "•")
           ($ :span (str "Item #" (inc (or index 0)))))

        ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9]"} (:item item))

        ($ :div {:class "p-6 rounded-2xl bg-[#1B1E1C] border border-[#2E4032] flex justify-between items-center"}
           ($ :div
              ($ :span {:class "text-xs font-mono uppercase text-[#E8E4D9]/50 block"} "Allocated Cost")
              ($ :span {:class "text-3xl font-mono font-bold text-[#D4A574]"}
                 (str "$" (util/format-currency (:cost-usd item)))))
           ($ :span {:class "px-3 py-1 rounded bg-[#8C3F23]/30 border border-[#8C3F23] text-xs font-mono text-[#D4A574]"}
              (str "Priority Level " (:priority-level item))))

        ($ :div {:class "pt-4 flex gap-4"}
           ($ :a {:href (str "/campaign/" (:slug campaign))
                  :class "px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8C3F23] to-[#D4A574] text-white text-xs font-bold uppercase tracking-wider"}
              "← Return to Campaign")
           ($ :a {:href "/requests"
                  :class "px-5 py-2.5 rounded-xl border border-[#2E4032] text-xs font-semibold text-[#E8E4D9]"}
              "All Requests")))))
