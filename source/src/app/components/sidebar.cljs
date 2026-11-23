(ns app.components.sidebar
  (:require [uix.core :as uix :refer [defui $]]
            [app.data :as data]
            [app.util :as util]))

(defui profile-card []
  ($ :div {:class "skeuo-card p-5 bg-[#242825] border border-[#2E4032] rounded-2xl shadow-xl"}
     ($ :div {:class "flex justify-center mb-4"}
        ($ :div {:class "w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8C3F23] to-[#2E4032] border border-[#D4A574]/30 flex items-center justify-center text-2xl font-serif font-black text-white shadow-lg"}
           "AD"))
     ($ :div {:class "text-center mb-3"}
        ($ :h3 {:class "font-serif font-bold text-lg text-[#E8E4D9]"} "Arepo Desir")
        ($ :p {:class "text-xs text-[#D4A574]/80 font-mono"} "Protocol Architect")
        ($ :p {:class "text-xs text-[#E8E4D9]/60 mt-1 leading-relaxed"}
           "Building decentralized mutual aid infrastructure for resilient community coordination."))
     ($ :div {:class "pt-3 border-t border-[#2E4032] flex justify-center gap-3 text-xs"}
        ($ :a {:href "https://github.com/ArepoDesir" :target "_blank" :class "text-[#E8E4D9]/60 hover:text-[#D4A574]"} "GitHub")
        ($ :a {:href "https://x.com/whoisarepo" :target "_blank" :class "text-[#E8E4D9]/60 hover:text-[#D4A574]"} "Twitter")
        ($ :a {:href "/about" :class "text-[#E8E4D9]/60 hover:text-[#D4A574]"} "About"))))

(defui categories-widget []
  ($ :div {:class "skeuo-card p-5 bg-[#242825] border border-[#2E4032] rounded-2xl shadow-xl space-y-3"}
     ($ :h4 {:class "font-serif font-bold text-sm text-[#D4A574] uppercase tracking-wider"} "Aid Categories")
     ($ :div {:class "space-y-1.5 text-xs"}
        (for [cat (take 6 data/base-categories)]
          ($ :a {:key (:name cat)
                 :href (str "/category/" (util/slugify (:name cat)))
                 :class "flex items-center justify-between p-1.5 rounded-lg hover:bg-[#2E4032]/40 text-[#E8E4D9]/80 hover:text-white transition-colors"}
             ($ :span {:class "flex items-center gap-2"}
                ($ :span {:class "w-2 h-2 rounded-full" :style {:background-color (:color cat)}})
                (:name cat))
             ($ :span {:class "text-[10px] text-[#E8E4D9]/40 font-mono"} "→"))))
     ($ :a {:href "/categories" :class "block text-center text-xs text-[#D4A574] hover:underline pt-2"} "View All Categories →")))

(defui tags-widget []
  ($ :div {:class "skeuo-card p-5 bg-[#242825] border border-[#2E4032] rounded-2xl shadow-xl space-y-3"}
     ($ :h4 {:class "font-serif font-bold text-sm text-[#D4A574] uppercase tracking-wider"} "Active Tags")
     ($ :div {:class "flex flex-wrap gap-1.5"}
        (for [tag (take 8 data/base-tags)]
          ($ :a {:key (:name tag)
                 :href (str "/tag/" (util/slugify (:name tag)))
                 :class "px-2.5 py-1 rounded-md bg-[#2E4032]/40 border border-[#2E4032] hover:border-[#D4A574]/40 text-[11px] text-[#E8E4D9]/70 hover:text-white transition"}
             (str "#" (:name tag)))))))

(defui sidebar [{:keys [mode data] :or {mode :global}}]
  ($ :aside {:class "w-full space-y-5"}
     (if (= mode :campaign)
       ($ :div {:class "skeuo-card p-5 bg-[#242825] border border-[#2E4032] rounded-2xl shadow-xl space-y-4"}
          ($ :div {:class "text-center"}
             ($ :div {:class "w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#8C3F23] to-[#2E4032] border-2 border-[#D4A574]/30 flex items-center justify-center text-2xl font-serif text-white shadow-md"}
                (str (first (or (:author data) "?"))))
             ($ :h3 {:class "font-serif font-bold text-base text-[#E8E4D9] mt-2"} (:author data))
             ($ :span {:class "text-[10px] uppercase font-mono text-[#D4A574] tracking-widest"} "Verified Beneficiary"))
          ($ :div {:class "p-2.5 rounded-xl bg-[#1B1E1C] border border-[#2E4032] text-center"}
             ($ :div {:class "text-[9px] uppercase tracking-wider text-[#E8E4D9]/40 font-bold mb-1"} "Wallet Address")
             ($ :div {:class "text-[10px] font-mono text-[#D4A574] break-all"} (or (:wallet-address data) "0x7a8...e42")))
          ($ :div {:class "pt-3 border-t border-[#2E4032] space-y-2 text-xs"}
             ($ :div {:class "flex items-center gap-2 text-green-400"}
                ($ :span "✓") ($ :span "On-Chain Signer"))
             ($ :div {:class "flex items-center gap-2 text-[#E8E4D9]/50"}
                ($ :span "🛡") ($ :span "EIP-712 Attested"))))
       ($ profile-card))
     ($ categories-widget)
     ($ tags-widget)))
