(ns app.pages.submit
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card]]))

(def ^:private input-class
  (str surface/inset-class " w-full px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#F2EFE8]/40 outline-none"))

(defui submit-view []
  ($ :div {:class "space-y-6"}
     ($ spotlight-card {:variant :strong :spotlight :gold :radius "rounded-3xl" :padding "p-8" :class "space-y-3"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8]"} "Submit An Aid Request")
        ($ :p {:class "text-sm text-[#F2EFE8]/75 leading-relaxed"}
           "Submit a transparent, itemized ledger of acute needs. All submissions must be attestable by a recognized relief entity or cryptographic multi-sig."))

     ($ spotlight-card {:variant :strong :spotlight :terracotta :radius "rounded-3xl" :padding "p-6 sm:p-8" :class "space-y-5"}
        ($ :div {:class "space-y-2"}
           ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Title of Request")
           ($ :input {:type "text" :placeholder "e.g. Critical Medical Evacuation - Central Valley Region"
                      :class input-class}))

        ($ :div {:class "grid grid-cols-1 sm:grid-cols-2 gap-4"}
           ($ :div {:class "space-y-2"}
              ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Author / Requester Name")
              ($ :input {:type "text" :placeholder "e.g. Ranger Alpha"
                         :class input-class}))
           ($ :div {:class "space-y-2"}
              ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Target Amount (USD)")
              ($ :input {:type "number" :placeholder "15400"
                         :class input-class})))

        ($ :div {:class "space-y-2"}
           ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Recipient Wallet Address")
           ($ :input {:type "text" :placeholder "0x89205A3A3b2A69De6Dbf7f01ED13B2108B2c43e7"
                      :class (str input-class " font-mono")}))

        ($ :div {:class "space-y-2"}
           ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Detailed Overview & Justification")
           ($ :textarea {:rows 5 :placeholder "Describe the crisis scenario, access constraints, and exact utilization of requested capital..."
                         :class (str input-class " leading-relaxed")}))

        ($ :button {:class (str surface/btn-primary-class " w-full py-4 font-serif font-bold text-base")}
           "Sign & Submit to Edge Relays"))))
