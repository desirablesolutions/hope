(ns app.pages.home
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card]]
            [app.components.ui :refer [network-status urgent-requests-list]]
            [app.data :as data]))

(defui hero-globe []
  ($ :div {:id "globe-mount" :class "hope-globe-wrap" :aria-label "Interactive HOPE community globe"}
     ($ :div {:class "hope-globe-ring"}
        ($ :canvas {:id "globe-canvas"}))
     ($ :div {:class "hope-globe-hint"} "drag to rotate")))

(defui home-view []
  (let [campaigns (data/get-campaigns)]
    ($ :div {:class "space-y-8"}
       ;; Hero Section with interactive rotating globe
       ($ spotlight-card {:variant :hero :spotlight :gold :radius "rounded-[32px]" :padding "p-7 sm:p-9"}
          ($ :div {:class "grid grid-cols-1 md:grid-cols-[1fr_248px] gap-8 items-center"}
             ($ :div {:class "space-y-5"}
                ($ :div {:class "flex flex-wrap items-center justify-between gap-2"}
                   ($ network-status)
                   ($ :span {:class "text-xs font-mono text-[#E0B684]/85 whitespace-nowrap"} "v0.1.0-mach"))
                ($ :h1 {:class "text-4xl sm:text-[2.85rem] font-serif font-black text-[#F3EFE7] tracking-tight leading-[1.12]"}
                   "Direct Mutual Aid." ($ :br)
                   ($ :span {:class "premium-text-gradient"}
                      "Zero Intermediaries."))
                ($ :p {:class "text-sm sm:text-base text-[#F3EFE7]/80 max-w-xl leading-relaxed"}
                   "Connect directly with individuals experiencing acute crisis. Verify ledgers via independent NGO attestations, and send aid with cryptographic transparency.")
                ($ :div {:class "flex flex-wrap items-center gap-3 pt-1"}
                   ($ :a {:href "/requests"
                          :class (str surface/btn-primary-class " px-6 py-3 font-serif font-bold text-sm")}
                      "Browse Requests")
                   ($ :a {:href "/submit"
                          :class (str surface/btn-ghost-class " px-6 py-3 text-sm")}
                      "Submit A Need")))
             ($ :div {:class "pb-4 md:pb-2"}
                ($ hero-globe))))

       ;; Urgent Requests Feed
       ($ urgent-requests-list {:campaigns campaigns}))))
