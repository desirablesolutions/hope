(ns app.pages.orgs
  (:require [clojure.string :as str]
            [uix.core :as uix :refer [defui $]]
            [app.components.surface :refer [spotlight-card surface-inset]]
            [app.data :as data]))

(defui orgs-view []
  (let [orgs (data/get-organizations)]
    ($ :div {:class "space-y-6"}
       ($ spotlight-card {:variant :strong :spotlight :gold :radius "rounded-3xl" :padding "p-6"}
          ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8] mb-2"} "Verified Relief Organizations")
          ($ :p {:class "text-sm text-[#F2EFE8]/75"}
             "Independent non-governmental organizations and logistics networks that endorse, audit, and attest to field needs."))

       ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
          (for [[slug org] orgs]
            ($ spotlight-card
               {:as :a
                :key (name slug)
                :href (str "/org/" (name slug))
                :interactive? true
                :spotlight :emerald
                :radius "rounded-2xl"
                :padding "p-6"
                :class "block space-y-3 group"}
               ($ :div {:class "flex items-center justify-between"}
                  ($ :span {:class "text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"}
                     (:short org))
                  ($ :span {:class "px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-950/70 text-emerald-200 border border-emerald-400/35"}
                     (or (:status org) "Active")))
               ($ :h3 {:class "font-serif font-bold text-lg text-[#F2EFE8] group-hover:text-[#D4A574] transition-colors"}
                  (:name org))
               ($ :p {:class "text-xs text-[#F2EFE8]/70 line-clamp-2 leading-relaxed"}
                  (:description org))
               ($ :div {:class "pt-2 flex items-center justify-between text-xs text-[#F2EFE8]/55"}
                  ($ :span (str (:review-count org) " Verifications"))
                  ($ :span {:class "text-[#D4A574] font-medium"} "View Profile →"))))))))

(defui org-detail-view [{:keys [org slug]}]
  ($ :div {:class "space-y-6"}
     ($ spotlight-card {:variant :hero :spotlight :emerald :radius "rounded-3xl" :padding "p-8" :class "space-y-4"}
        ($ :div {:class "flex items-center justify-between"}
           ($ :span {:class "px-3 py-1 rounded-full text-xs font-mono bg-[#8C3F23]/55 text-[#F2EFE8] border border-[#D4A574]/40"}
              (:type org))
           ($ :span {:class "text-xs font-mono text-emerald-300"} "✓ Attestation Authority"))

        ($ :h1 {:class "text-3xl sm:text-4xl font-serif font-black text-[#F2EFE8]"}
           (:name org))

        ($ :p {:class "text-base text-[#F2EFE8]/85 leading-relaxed"}
           (:description org))

        ($ :div {:class "pt-4 border-t border-[#F2EFE8]/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs"}
           ($ surface-inset {:class "p-3"}
              ($ :span {:class "text-[10px] uppercase font-bold text-[#D4A574] block mb-1"} "Services Provided")
              ($ :p {:class "text-[#F2EFE8]/75"} (str/join ", " (or (:services org) []))))
           ($ surface-inset {:class "p-3"}
              ($ :span {:class "text-[10px] uppercase font-bold text-[#D4A574] block mb-1"} "Contact & Verification")
              ($ :p {:class "text-[#F2EFE8]/75 break-all"} (get-in org [:contact :website])))))))
