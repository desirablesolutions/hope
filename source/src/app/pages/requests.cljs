(ns app.pages.requests
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.ui :refer [live-request-card]]
            [app.data :as data]))

(defui requests-view []
  (let [campaigns (data/get-campaigns)]
    ($ :div {:class "space-y-6"}
       ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"}
          ($ :div
             ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9]"} "Active Aid Requests")
             ($ :p {:class "text-sm text-[#E8E4D9]/60 mt-1"}
                (str "Displaying " (count campaigns) " verified humanitarian campaigns.")))
          ($ :a {:href "/submit"
                 :class "px-4 py-2 rounded-xl bg-gradient-to-r from-[#8C3F23] to-[#D4A574] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:opacity-90 transition"}
             "Submit Request"))

       ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
          (for [c campaigns]
            ($ live-request-card {:key (:slug c) :campaign c}))))))
