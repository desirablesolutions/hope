(ns app.pages.donee
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :refer [spotlight-card]]
            [app.components.ui :refer [live-request-card]]
            [app.data :as data]))

(defui donee-view [{:keys [author]}]
  (let [campaigns (filter (fn [c] (= (:author c) author)) (data/get-campaigns))]
    ($ :div {:class "space-y-6"}
       ($ spotlight-card {:variant :hero :spotlight :emerald :radius "rounded-3xl" :padding "p-8" :class "space-y-4 text-center"}
          ($ :div {:class "w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#8C3F23] to-[#2E4032] border-2 border-[#D4A574]/50 flex items-center justify-center text-3xl font-serif text-white shadow-xl"}
             (str (first (or author "?"))))
          ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8]"} author)
          ($ :p {:class "text-xs font-mono text-[#D4A574]"} "Attested Relief Beneficiary")
          ($ :p {:class "text-sm text-[#F2EFE8]/70 max-w-lg mx-auto"}
             "Direct peer-to-peer recipient account verified by independent attestation authorities on the HOPE network."))

       ($ :div {:class "space-y-4"}
          ($ :h3 {:class "font-serif font-bold text-xl text-[#F2EFE8]"} "Associated Campaigns")
          ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
             (for [c campaigns]
               ($ live-request-card {:key (:slug c) :campaign c})))))))
