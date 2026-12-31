(ns app.pages.home
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card]]
            [app.components.ui :refer [network-status urgent-requests-list]]
            [app.data :as data]))

(defui home-view []
  (let [campaigns (data/get-campaigns)]
    ($ :div {:class "space-y-8"}
       ;; Hero Section
       ($ spotlight-card {:variant :hero :spotlight :gold :radius "rounded-3xl" :padding "p-8"}
          ($ :div {:class "flex justify-between items-center mb-6"}
             ($ network-status)
             ($ :span {:class "text-xs font-mono text-[#D4A574]/80"} "v0.1.0-mach"))
          ($ :h1 {:class "text-4xl sm:text-5xl font-serif font-black text-[#F2EFE8] tracking-tight leading-tight mb-4"}
             "Direct Mutual Aid." ($ :br)
             ($ :span {:class "premium-text-gradient"}
                "Zero Intermediaries."))
          ($ :p {:class "text-base sm:text-lg text-[#F2EFE8]/80 max-w-2xl leading-relaxed mb-6"}
             "Connect directly with individuals experiencing acute crisis. Verify ledgers via independent NGO attestations, and send aid with cryptographic transparency.")
          ($ :div {:class "flex flex-wrap gap-4"}
             ($ :a {:href "/requests"
                    :class (str surface/btn-primary-class " px-6 py-3 font-serif font-bold text-sm")}
                "Browse Verified Requests")
             ($ :a {:href "/submit"
                    :class (str surface/btn-ghost-class " px-6 py-3 text-sm")}
                "Submit A Need")))

       ;; Urgent Requests Feed
       ($ urgent-requests-list {:campaigns campaigns}))))
