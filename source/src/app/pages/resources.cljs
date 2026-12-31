(ns app.pages.resources
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :refer [spotlight-card]]
            [app.data :as data]))

(defui resources-view []
  (let [orgs (data/get-organizations)]
    ($ :div {:class "space-y-6"}
       ($ spotlight-card {:variant :strong :spotlight :gold :radius "rounded-3xl" :padding "p-6"}
          ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8] mb-2"} "Humanitarian Aid Resources")
          ($ :p {:class "text-sm text-[#F2EFE8]/75"}
             "Direct directory of verified medical, logistics, legal, and food supply partners."))

       ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
          (for [[slug org] orgs]
            ($ spotlight-card
               {:key (name slug)
                :interactive? true
                :spotlight :pearl
                :radius "rounded-2xl"
                :padding "p-6"
                :class "space-y-3"}
               ($ :div {:class "flex items-center justify-between"}
                  ($ :span {:class "text-xs font-mono font-bold text-[#D4A574]"} (:short org))
                  ($ :span {:class "text-xs text-[#F2EFE8]/55"} (:type org)))
               ($ :h3 {:class "font-serif font-bold text-lg text-[#F2EFE8]"} (:name org))
               ($ :p {:class "text-xs text-[#F2EFE8]/70 leading-relaxed"} (:description org))
               ($ :div {:class "pt-2"}
                  ($ :a {:href (get-in org [:contact :website]) :target "_blank"
                         :class "text-xs text-[#D4A574] hover:underline flex items-center gap-1 font-semibold"}
                     "Official Portal ↗"))))))))
