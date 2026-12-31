(ns app.pages.item
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card surface-inset]]
            [app.util :as util]))

(defui item-view [{:keys [item campaign index]}]
  ($ :div {:class "space-y-6"}
     ($ spotlight-card {:variant :hero :spotlight :gold :radius "rounded-3xl" :padding "p-8" :class "space-y-4"}
        ($ :div {:class "flex items-center gap-2 text-xs font-mono text-[#D4A574]"}
           ($ :a {:href (str "/campaign/" (:slug campaign)) :class "hover:underline"} (:title campaign))
           ($ :span "•")
           ($ :span (str "Item #" (inc (or index 0)))))

        ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8]"} (:item item))

        ($ surface-inset {:class "p-6 flex justify-between items-center gap-4"}
           ($ :div
              ($ :span {:class "text-xs font-mono uppercase text-[#F2EFE8]/60 block"} "Allocated Cost")
              ($ :span {:class "text-3xl font-mono font-bold text-[#D4A574]"}
                 (str "$" (util/format-currency (:cost-usd item)))))
           ($ :span {:class "px-3 py-1 rounded-full bg-[#8C3F23]/55 border border-[#D4A574]/40 text-xs font-mono text-[#F2EFE8]"}
              (str "Priority Level " (:priority-level item))))

        ($ :div {:class "pt-4 flex flex-wrap gap-4"}
           ($ :a {:href (str "/campaign/" (:slug campaign))
                  :class (str surface/btn-primary-class " px-5 py-2.5 text-xs font-bold uppercase tracking-wider")}
              "← Return to Campaign")
           ($ :a {:href "/requests"
                  :class (str surface/btn-ghost-class " px-5 py-2.5 text-xs")}
              "All Requests")))))
