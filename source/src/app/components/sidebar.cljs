(ns app.components.sidebar
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card surface-inset]]
            [app.data :as data]
            [app.util :as util]))

(defui profile-card []
  ($ spotlight-card {:radius "rounded-2xl" :padding "p-5" :spotlight :gold}
     ($ :div {:class "flex justify-center mb-4"}
        ($ :div {:class "w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8C3F23] to-[#2E4032] border border-[#F2EFE8]/25 flex items-center justify-center text-2xl font-serif font-black text-white shadow-lg"}
           "AD"))
     ($ :div {:class "text-center mb-3"}
        ($ :h3 {:class "font-serif font-bold text-lg text-[#F2EFE8]"} "Arepo Desir")
        ($ :p {:class "text-xs text-[#D4A574]/90 font-mono"} "Protocol Architect")
        ($ :p {:class "text-xs text-[#F2EFE8]/70 mt-1 leading-relaxed"}
           "Building decentralized mutual aid infrastructure for resilient community coordination."))
     ($ :div {:class "pt-3 border-t border-[#F2EFE8]/15 flex justify-center gap-3 text-xs"}
        ($ :a {:href "https://github.com/ArepoDesir" :target "_blank" :class "text-[#F2EFE8]/70 hover:text-[#D4A574] transition-colors"} "GitHub")
        ($ :a {:href "https://x.com/whoisarepo" :target "_blank" :class "text-[#F2EFE8]/70 hover:text-[#D4A574] transition-colors"} "Twitter")
        ($ :a {:href "/about" :class "text-[#F2EFE8]/70 hover:text-[#D4A574] transition-colors"} "About"))))

(defui categories-widget []
  ($ spotlight-card {:radius "rounded-2xl" :padding "p-5" :spotlight :pearl :class "space-y-3"}
     ($ :h4 {:class "font-serif font-bold text-sm text-[#D4A574] uppercase tracking-wider"} "Aid Categories")
     ($ :div {:class "space-y-1.5 text-xs"}
        (for [cat (take 6 data/base-categories)]
          ($ :a {:key (:name cat)
                 :href (str "/category/" (util/slugify (:name cat)))
                 :class "flex items-center justify-between p-1.5 rounded-lg hover:bg-white/10 text-[#F2EFE8]/80 hover:text-white transition-colors"}
             ($ :span {:class "flex items-center gap-2"}
                ($ :span {:class "w-2 h-2 rounded-full shadow-sm" :style {:background-color (:color cat)}})
                (:name cat))
             ($ :span {:class "text-[10px] text-[#F2EFE8]/50 font-mono"} "→"))))
     ($ :a {:href "/categories" :class "block text-center text-xs text-[#D4A574] hover:underline pt-2"} "View All Categories →")))

(defui tags-widget []
  ($ spotlight-card {:radius "rounded-2xl" :padding "p-5" :spotlight :gold :class "space-y-3"}
     ($ :h4 {:class "font-serif font-bold text-sm text-[#D4A574] uppercase tracking-wider"} "Active Tags")
     ($ :div {:class "flex flex-wrap gap-1.5"}
        (for [tag (take 8 data/base-tags)]
          ($ :a {:key (:name tag)
                 :href (str "/tag/" (util/slugify (:name tag)))
                 :class (str surface/pill-class " px-2.5 py-1 text-[11px] text-[#F2EFE8]/80 hover:text-white")}
             (str "#" (:name tag)))))))

(defui sidebar [{:keys [mode data] :or {mode :global}}]
  ($ :aside {:class "w-full space-y-5"}
     (if (= mode :campaign)
       ($ spotlight-card {:radius "rounded-2xl" :padding "p-5" :spotlight :emerald :class "space-y-4"}
          ($ :div {:class "text-center"}
             ($ :div {:class "w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#8C3F23] to-[#2E4032] border-2 border-[#D4A574]/40 flex items-center justify-center text-2xl font-serif text-white shadow-md"}
                (str (first (or (:author data) "?"))))
             ($ :h3 {:class "font-serif font-bold text-base text-[#F2EFE8] mt-2"} (:author data))
             ($ :span {:class "text-[10px] uppercase font-mono text-[#D4A574] tracking-widest"} "Verified Beneficiary"))
          ($ surface-inset {:class "p-2.5 text-center"}
             ($ :div {:class "text-[9px] uppercase tracking-wider text-[#F2EFE8]/50 font-bold mb-1"} "Wallet Address")
             ($ :div {:class "text-[10px] font-mono text-[#D4A574] break-all"} (or (:wallet-address data) "0x7a8...e42")))
          ($ :div {:class "pt-3 border-t border-[#F2EFE8]/15 space-y-2 text-xs"}
             ($ :div {:class "flex items-center gap-2 text-emerald-400"}
                ($ :span "✓") ($ :span "On-Chain Signer"))
             ($ :div {:class "flex items-center gap-2 text-[#F2EFE8]/65"}
                ($ :span "🛡") ($ :span "EIP-712 Attested"))))
       ($ profile-card))
     ($ categories-widget)
     ($ tags-widget)))
