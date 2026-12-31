(ns app.pages.about
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card surface-inset]]))

(defui about-view []
  ($ :div {:class "space-y-6"}
     ($ spotlight-card {:variant :hero :spotlight :gold :radius "rounded-3xl" :padding "p-8" :class "space-y-4"}
        ($ :span {:class "text-xs font-mono uppercase tracking-widest text-[#D4A574] font-bold"} "HOPE Specification")
        ($ :h1 {:class "text-4xl font-serif font-black text-[#F2EFE8]"} "Helping Other People Exist")
        ($ :p {:class "text-base text-[#F2EFE8]/85 leading-relaxed"}
           "HOPE is a serverless, peer-to-peer humanitarian funding protocol architected to operate during crisis scenarios where legacy banking and centralized platforms fail.")
        ($ :p {:class "text-base text-[#F2EFE8]/85 leading-relaxed"}
           "By decoupling aid verification from fund custody, donors send funds directly to audited multisig smart contracts or beneficiary self-custody wallets, unlocking release upon verified milestone completion."))

     ($ :div {:class "grid grid-cols-1 md:grid-cols-3 gap-4 text-xs"}
        ($ spotlight-card {:radius "rounded-2xl" :padding "p-5" :spotlight :gold :interactive? true :class "space-y-2"}
           ($ :h3 {:class "font-serif font-bold text-sm text-[#D4A574]"} "0% Fees")
           ($ :p {:class "text-[#F2EFE8]/70 leading-relaxed"}
              "100% of donated capital routes directly to the beneficiary without payment processor taxation."))
        ($ spotlight-card {:radius "rounded-2xl" :padding "p-5" :spotlight :emerald :interactive? true :class "space-y-2"}
           ($ :h3 {:class "font-serif font-bold text-sm text-[#D4A574]"} "Attestation Driven")
           ($ :p {:class "text-[#F2EFE8]/70 leading-relaxed"}
              "Requests are corroborated with cryptographic signatures by Doctors Without Borders, Red Cross, and local co-ops."))
        ($ spotlight-card {:radius "rounded-2xl" :padding "p-5" :spotlight :pearl :interactive? true :class "space-y-2"}
           ($ :h3 {:class "font-serif font-bold text-sm text-[#D4A574]"} "Isomorphic & Resilient")
           ($ :p {:class "text-[#F2EFE8]/70 leading-relaxed"}
              "Runs entirely offline from static bundles, synchronizing across edge nodes with zero backend dependencies.")))))

(defui help-view []
  ($ :div {:class "space-y-6"}
     ($ spotlight-card {:variant :strong :spotlight :terracotta :radius "rounded-3xl" :padding "p-8" :class "space-y-4"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8]"} "Emergency Assistance & Support")
        ($ :p {:class "text-sm text-[#F2EFE8]/75 leading-relaxed"}
           "If you are in an immediate life-threatening situation, contact local emergency services immediately. For crisis mutual aid requests, submit your verified need through the portal.")
        ($ :div {:class "pt-4"}
           ($ :a {:href "/submit"
                  :class (str surface/btn-primary-class " inline-flex px-5 py-2.5 text-xs font-bold uppercase tracking-wider")}
              "Submit Urgent Need →")))))

(defui support-view []
  ($ :div {:class "space-y-6"}
     ($ spotlight-card {:variant :strong :spotlight :gold :radius "rounded-3xl" :padding "p-8" :class "space-y-4"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8]"} "Support & Donate")
        ($ :p {:class "text-sm text-[#F2EFE8]/75 leading-relaxed"}
           "Support the open-source maintenance of the HOPE protocol and infrastructure.")
        ($ surface-inset {:class "p-4 font-mono text-xs text-[#D4A574] break-all"}
           "Protocol Treasury: 0x8C3F230000000000000000000000000000000001"))))
