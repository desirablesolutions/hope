(ns app.pages.resources
  (:require [uix.core :as uix :refer [defui $]]
            [app.data :as data]))

(defui resources-view []
  (let [orgs (data/get-organizations)]
    ($ :div {:class "space-y-6"}
       ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl"}
          ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9] mb-2"} "Humanitarian Aid Resources")
          ($ :p {:class "text-sm text-[#E8E4D9]/70"}
             "Direct directory of verified medical, logistics, legal, and food supply partners."))

       ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
          (for [[slug org] orgs]
            ($ :div {:key (name slug)
                     :class "p-6 rounded-2xl bg-[#242825] border border-[#2E4032] shadow-md space-y-3"}
               ($ :div {:class "flex items-center justify-between"}
                  ($ :span {:class "text-xs font-mono font-bold text-[#D4A574]"} (:short org))
                  ($ :span {:class "text-xs text-[#E8E4D9]/40"} (:type org)))
               ($ :h3 {:class "font-serif font-bold text-lg text-[#E8E4D9]"} (:name org))
               ($ :p {:class "text-xs text-[#E8E4D9]/60 leading-relaxed"} (:description org))
               ($ :div {:class "pt-2"}
                  ($ :a {:href (get-in org [:contact :website]) :target "_blank"
                         :class "text-xs text-[#D4A574] hover:underline flex items-center gap-1 font-semibold"}
                     "Official Portal ↗"))))))))
