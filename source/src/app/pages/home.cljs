(ns app.pages.home
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.ui :refer [network-status urgent-requests-list]]
            [app.data :as data]
            [app.util :as util]))

(defui home-view []
  (let [campaigns (data/get-campaigns)]
    ($ :div {:class "space-y-8"}
       ;; Hero Section
       ($ :div {:class "skeuo-card p-8 bg-gradient-to-br from-[#242825] to-[#1B1E1C] border border-[#2E4032] rounded-3xl shadow-2xl relative overflow-hidden"}
          ($ :div {:class "flex justify-between items-center mb-6"}
             ($ network-status)
             ($ :span {:class "text-xs font-mono text-[#D4A574]/60"} "v0.1.0-mach"))
          ($ :h1 {:class "text-4xl sm:text-5xl font-serif font-black text-[#E8E4D9] tracking-tight leading-tight mb-4"}
             "Direct Mutual Aid." ($ :br)
             ($ :span {:class "text-transparent bg-clip-text bg-gradient-to-r from-[#D4A574] via-[#8C3F23] to-[#D4A574]"}
                "Zero Intermediaries."))
          ($ :p {:class "text-base sm:text-lg text-[#E8E4D9]/70 max-w-2xl leading-relaxed mb-6"}
             "Connect directly with individuals experiencing acute crisis. Verify ledgers via independent NGO attestations, and send aid with cryptographic transparency.")
          ($ :div {:class "flex flex-wrap gap-4"}
             ($ :a {:href "/requests"
                    :class "px-6 py-3 rounded-xl bg-gradient-to-r from-[#8C3F23] to-[#D4A574] hover:opacity-90 text-white font-serif font-bold text-sm tracking-wide shadow-lg transition active:scale-95"}
                "Browse Verified Requests")
             ($ :a {:href "/submit"
                    :class "px-6 py-3 rounded-xl border border-[#2E4032] hover:border-[#D4A574]/40 bg-[#1B1E1C] text-sm font-semibold text-[#E8E4D9] transition-colors"}
                "Submit A Need")))

       ;; Urgent Requests Feed
       ($ urgent-requests-list {:campaigns campaigns}))))
