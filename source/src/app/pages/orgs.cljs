(ns app.pages.orgs
  (:require [uix.core :as uix :refer [defui $]]
            [app.data :as data]))

(defui orgs-view []
  (let [orgs (data/get-organizations)]
    ($ :div {:class "space-y-6"}
       ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl"}
          ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9] mb-2"} "Verified Relief Organizations")
          ($ :p {:class "text-sm text-[#E8E4D9]/70"}
             "Independent non-governmental organizations and logistics networks that endorse, audit, and attest to field needs."))

       ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
          (for [[slug org] orgs]
            ($ :a {:key (name slug)
                   :href (str "/org/" (name slug))
                   :class "p-6 rounded-2xl bg-[#242825] border border-[#2E4032] hover:border-[#D4A574]/50 transition-all shadow-md space-y-3 group"}
               ($ :div {:class "flex items-center justify-between"}
                  ($ :span {:class "text-xs font-mono font-bold uppercase tracking-wider text-[#D4A574]"}
                     (:short org))
                  ($ :span {:class "px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/60 text-emerald-300 border border-emerald-800/60"}
                     (or (:status org) "Active")))
               ($ :h3 {:class "font-serif font-bold text-lg text-[#E8E4D9] group-hover:text-[#D4A574] transition-colors"}
                  (:name org))
               ($ :p {:class "text-xs text-[#E8E4D9]/60 line-clamp-2 leading-relaxed"}
                  (:description org))
               ($ :div {:class "pt-2 flex items-center justify-between text-xs text-[#E8E4D9]/40"}
                  ($ :span (str (:review-count org) " Verifications"))
                  ($ :span {:class "text-[#D4A574] font-medium"} "View Profile →"))))))))

(defui org-detail-view [{:keys [org slug]}]
  ($ :div {:class "space-y-6"}
     ($ :div {:class "skeuo-card p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-4 relative overflow-hidden"}
        ($ :div {:class "flex items-center justify-between"}
           ($ :span {:class "px-3 py-1 rounded-full text-xs font-mono bg-[#8C3F23]/30 text-[#D4A574] border border-[#8C3F23]"}
              (:type org))
           ($ :span {:class "text-xs font-mono text-emerald-400"} "✓ Attestation Authority"))

        ($ :h1 {:class "text-3xl sm:text-4xl font-serif font-black text-[#E8E4D9]"}
           (:name org))

        ($ :p {:class "text-base text-[#E8E4D9]/80 leading-relaxed"}
           (:description org))

        ($ :div {:class "pt-4 border-t border-[#2E4032] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs"}
           ($ :div {:class "p-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032]"}
              ($ :span {:class "text-[10px] uppercase font-bold text-[#D4A574] block mb-1"} "Services Provided")
              ($ :p {:class "text-[#E8E4D9]/70"} (clojure.string/join ", " (or (:services org) []))))
           ($ :div {:class "p-3 rounded-xl bg-[#1B1E1C] border border-[#2E4032]"}
              ($ :span {:class "text-[10px] uppercase font-bold text-[#D4A574] block mb-1"} "Contact & Verification")
              ($ :p {:class "text-[#E8E4D9]/70"} (get-in org [:contact :website])))))))
