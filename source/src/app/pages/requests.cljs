(ns app.pages.requests
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card]]
            [app.components.ui :refer [live-request-card]]
            [app.data :as data]))

(defui requests-view []
  (let [campaigns (data/get-campaigns)]
    ($ :div {:class "space-y-6"}
       ($ spotlight-card
          {:variant :strong
           :spotlight :gold
           :radius "rounded-3xl"
           :padding "p-6"
           :class "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"}
          ($ :div
             ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8]"} "Active Aid Requests")
             ($ :p {:class "text-sm text-[#F2EFE8]/70 mt-1"}
                (str "Displaying " (count campaigns) " verified humanitarian campaigns.")))
          ($ :a {:href "/submit"
                 :class (str surface/btn-primary-class " px-4 py-2 text-xs font-bold uppercase tracking-wider shrink-0")}
             "Submit Request"))

       ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
          (for [c campaigns]
            ($ live-request-card {:key (:slug c) :campaign c}))))))
