(ns app.pages.about
  (:require [uix.core :as uix :refer [defui $]]))

(defui about-view []
  ($ :div {:class "space-y-6"}
     ($ :div {:class "skeuo-card p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-4"}
        ($ :span {:class "text-xs font-mono uppercase tracking-widest text-[#D4A574] font-bold"} "HOPE Specification")
        ($ :h1 {:class "text-4xl font-serif font-black text-[#E8E4D9]"} "Helping Other People Exist")
        ($ :p {:class "text-base text-[#E8E4D9]/80 leading-relaxed"}
           "HOPE is a serverless, peer-to-peer humanitarian funding protocol architected to operate during crisis scenarios where legacy banking and centralized platforms fail.")
        ($ :p {:class "text-base text-[#E8E4D9]/80 leading-relaxed"}
           "By decoupling aid verification from fund custody, donors send funds directly to audited multisig smart contracts or beneficiary self-custody wallets, unlocking release upon verified milestone completion."))

     ($ :div {:class "grid grid-cols-1 md:grid-cols-3 gap-4 text-xs"}
        ($ :div {:class "p-5 rounded-2xl bg-[#242825] border border-[#2E4032] shadow-md space-y-2"}
           ($ :h3 {:class "font-serif font-bold text-sm text-[#D4A574]"} "0% Fees")
           ($ :p {:class "text-[#E8E4D9]/60 leading-relaxed"}
              "100% of donated capital routes directly to the beneficiary without payment processor taxation."))
        ($ :div {:class "p-5 rounded-2xl bg-[#242825] border border-[#2E4032] shadow-md space-y-2"}
           ($ :h3 {:class "font-serif font-bold text-sm text-[#D4A574]"} "Attestation Driven")
           ($ :p {:class "text-[#E8E4D9]/60 leading-relaxed"}
              "Requests are corroborated with cryptographic signatures by Doctors Without Borders, Red Cross, and local co-ops."))
        ($ :div {:class "p-5 rounded-2xl bg-[#242825] border border-[#2E4032] shadow-md space-y-2"}
           ($ :h3 {:class "font-serif font-bold text-sm text-[#D4A574]"} "Isomorphic & Resilient")
           ($ :p {:class "text-[#E8E4D9]/60 leading-relaxed"}
              "Runs entirely offline from static bundles, synchronizing across edge nodes with zero backend dependencies.")))))

(defui help-view []
  ($ :div {:class "space-y-6"}
     ($ :div {:class "skeuo-card p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-4"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9]"} "Emergency Assistance & Support")
        ($ :p {:class "text-sm text-[#E8E4D9]/70 leading-relaxed"}
           "If you are in an immediate life-threatening situation, contact local emergency services immediately. For crisis mutual aid requests, submit your verified need through the portal.")
        ($ :div {:class "pt-4"}
           ($ :a {:href "/submit"
                  :class "px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8C3F23] to-[#D4A574] text-white text-xs font-bold uppercase tracking-wider"}
              "Submit Urgent Need →")))))

(defui support-view []
  ($ :div {:class "space-y-6"}
     ($ :div {:class "skeuo-card p-8 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-4"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9]"} "Support & Donate")
        ($ :p {:class "text-sm text-[#E8E4D9]/70 leading-relaxed"}
           "Support the open-source maintenance of the HOPE protocol and infrastructure.")
        ($ :div {:class "p-4 rounded-xl bg-[#1B1E1C] border border-[#2E4032] font-mono text-xs text-[#D4A574]"}
           "Protocol Treasury: 0x8C3F230000000000000000000000000000000001"))))
