(ns app.pages.submit
  (:require [uix.core :as uix :refer [defui $]]))

(defui submit-view []
  ($ :div {:class "space-y-6"}
     ($ :div {:class "skeuo-card p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-3"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9]"} "Submit An Aid Request")
        ($ :p {:class "text-sm text-[#E8E4D9]/70 leading-relaxed"}
           "Submit a transparent, itemized ledger of acute needs. All submissions must be attestable by a recognized relief entity or cryptographic multi-sig."))

     ($ :div {:class "skeuo-card p-6 sm:p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-5"}
        ($ :div {:class "space-y-2"}
           ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Title of Request")
           ($ :input {:type "text" :placeholder "e.g. Critical Medical Evacuation - Central Valley Region"
                      :class "w-full px-4 py-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032] focus:border-[#D4A574] text-sm text-[#E8E4D9] outline-none"}))

        ($ :div {:class "grid grid-cols-1 sm:grid-cols-2 gap-4"}
           ($ :div {:class "space-y-2"}
              ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Author / Requester Name")
              ($ :input {:type "text" :placeholder "e.g. Ranger Alpha"
                         :class "w-full px-4 py-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032] focus:border-[#D4A574] text-sm text-[#E8E4D9] outline-none"}))
           ($ :div {:class "space-y-2"}
              ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Target Amount (USD)")
              ($ :input {:type "number" :placeholder "15400"
                         :class "w-full px-4 py-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032] focus:border-[#D4A574] text-sm text-[#E8E4D9] outline-none"})))

        ($ :div {:class "space-y-2"}
           ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Recipient Wallet Address")
           ($ :input {:type "text" :placeholder "0x89205A3A3b2A69De6Dbf7f01ED13B2108B2c43e7"
                      :class "w-full px-4 py-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032] focus:border-[#D4A574] text-sm font-mono text-[#E8E4D9] outline-none"}))

        ($ :div {:class "space-y-2"}
           ($ :label {:class "block text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"} "Detailed Overview & Justification")
           ($ :textarea {:rows 5 :placeholder "Describe the crisis scenario, access constraints, and exact utilization of requested capital..."
                         :class "w-full px-4 py-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032] focus:border-[#D4A574] text-sm text-[#E8E4D9] outline-none leading-relaxed"}))

        ($ :button {:class "w-full py-4 rounded-xl bg-gradient-to-r from-[#8C3F23] to-[#D4A574] text-white font-serif font-bold text-base tracking-wide shadow-xl hover:opacity-95 transition active:scale-95"}
           "Sign & Submit to Edge Relays"))))
