(ns app.components.sidebar
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card surface-inset]]
            [app.data :as data]
            [app.util :as util]))

(defui holo-cross-emblem []
  ($ :a {:href "/about"
         :aria-label "About HOPE"
         :class "holo-cross-stage mb-4 block"}
     ($ :div {:class "holo-cross-card"}
        ($ :span {:class "holo-cross-foil" :aria-hidden "true"})
        ($ :span {:class "holo-sparkle holo-sparkle--1" :aria-hidden "true"} "✦")
        ($ :span {:class "holo-sparkle holo-sparkle--2" :aria-hidden "true"} "✦")
        ($ :span {:class "holo-sparkle holo-sparkle--3" :aria-hidden "true"} "✧")
        ($ :span {:class "holo-sparkle holo-sparkle--4" :aria-hidden "true"} "·")
        ($ :div {:class "holo-cross-halo"}
           ($ :span {:class "holo-cross-glyph"} "✠")))))

(defui profile-card []
  ($ spotlight-card {:radius "rounded-[28px]" :padding "p-5" :spotlight :pearl}
     ($ holo-cross-emblem)
     ($ :div {:class "text-center mb-3"}
        ($ :h3 {:class "font-serif font-bold italic text-lg text-[#F3EFE7]"} "Welcome to HOPE")
        ($ :div {:class "h-1 w-10 mx-auto my-2 rounded-full bg-gradient-to-r from-[#f2c4cf] via-[#e0b684] to-[#a8e0cc]"})
        ($ :p {:class "text-xs text-[#E0B684]/90 font-mono"} "Arepo Desir • Protocol Architect")
        ($ :p {:class "text-xs text-[#F3EFE7]/72 mt-1.5 leading-relaxed"}
           "Building decentralized mutual aid infrastructure for resilient community coordination."))
     ($ :div {:class "pt-3 border-t border-[#F3EFE7]/15 flex justify-center gap-2 text-xs"}
        ($ :a {:href "https://github.com/ArepoDesir" :target "_blank"
               :class (str surface/pill-class " px-3 py-1 text-[11px] text-[#F3EFE7]/80 hover:text-[#E0B684]")} "GitHub")
        ($ :a {:href "https://x.com/whoisarepo" :target "_blank"
               :class (str surface/pill-class " px-3 py-1 text-[11px] text-[#F3EFE7]/80 hover:text-[#E0B684]")} "Twitter")
        ($ :a {:href "/about"
               :class (str surface/pill-class " px-3 py-1 text-[11px] text-[#F3EFE7]/80 hover:text-[#E0B684]")} "About"))))

(defui categories-widget []
  ($ spotlight-card {:radius "rounded-[28px]" :padding "p-5" :spotlight :pearl :class "space-y-3"}
     ($ :h4 {:class "font-serif font-bold text-sm text-[#E0B684] uppercase tracking-wider"} "Aid Categories")
     ($ :div {:class "space-y-1 text-xs"}
        (for [cat (take 6 data/base-categories)]
          ($ :a {:key (:name cat)
                 :href (str "/category/" (util/slugify (:name cat)))
                 :class "flex items-center justify-between px-3 py-1.5 rounded-full hover:bg-white/10 text-[#F3EFE7]/82 hover:text-white transition-colors whitespace-nowrap"}
             ($ :span {:class "flex items-center gap-2"}
                ($ :span {:class "w-2 h-2 rounded-full shadow-sm shrink-0" :style {:background-color (:color cat)}})
                (:name cat))
             ($ :span {:class "text-[10px] text-[#F3EFE7]/50 font-mono"} "→"))))
     ($ :a {:href "/categories" :class "block text-center text-xs text-[#E0B684] hover:underline pt-1 whitespace-nowrap"} "View All Categories →")))

(defui tags-widget []
  ($ spotlight-card {:radius "rounded-[28px]" :padding "p-5" :spotlight :gold :class "space-y-3"}
     ($ :h4 {:class "font-serif font-bold text-sm text-[#E0B684] uppercase tracking-wider"} "Active Tags")
     ($ :div {:class "flex flex-wrap gap-1.5"}
        (for [tag (take 8 data/base-tags)]
          ($ :a {:key (:name tag)
                 :href (str "/tag/" (util/slugify (:name tag)))
                 :class (str surface/pill-class " px-3 py-1 text-[11px] text-[#F3EFE7]/82 hover:text-white")}
             (str "#" (:name tag)))))))

(defui sidebar [{:keys [mode data] :or {mode :global}}]
  ($ :aside {:class "w-full space-y-5"}
     (if (= mode :campaign)
       ($ spotlight-card {:radius "rounded-[28px]" :padding "p-5" :spotlight :emerald :class "space-y-4"}
          ($ :div {:class "text-center"}
             ($ :div {:class "w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#f2c4cf]/30 via-[#e0b684]/35 to-[#a8e0cc]/30 border border-[#F3EFE7]/35 flex items-center justify-center text-2xl font-serif text-white shadow-md"}
                (str (first (or (:author data) "?"))))
             ($ :h3 {:class "font-serif font-bold text-base text-[#F3EFE7] mt-2"} (:author data))
             ($ :span {:class "text-[10px] uppercase font-mono text-[#E0B684] tracking-widest"} "Verified Beneficiary"))
          ($ surface-inset {:class "p-3 text-center"}
             ($ :div {:class "text-[9px] uppercase tracking-wider text-[#F3EFE7]/55 font-bold mb-1"} "Wallet Address")
             ($ :div {:class "text-[10px] font-mono text-[#E0B684] break-all"} (or (:wallet-address data) "0x7a8...e42")))
          ($ :div {:class "pt-3 border-t border-[#F3EFE7]/15 space-y-2 text-xs"}
             ($ :div {:class "flex items-center gap-2 text-emerald-300"}
                ($ :span "✓") ($ :span "On-Chain Signer"))
             ($ :div {:class "flex items-center gap-2 text-[#F3EFE7]/70"}
                ($ :span "🛡") ($ :span "EIP-712 Attested"))))
       ($ profile-card))
     ($ categories-widget)
     ($ tags-widget)))
