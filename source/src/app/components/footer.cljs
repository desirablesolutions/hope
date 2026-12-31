(ns app.components.footer
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card]]))

(defui footer []
  ($ :footer {:class (surface/surface-classes {:variant :footer
                                               :radius "rounded-t-[32px]"
                                               :padding "py-12"
                                               :class "mt-20"})}
     ($ :div {:class "max-w-5xl mx-auto px-4"}
        ;; Stats bar
        ($ spotlight-card
           {:variant :strong
            :spotlight :gold
            :radius "rounded-3xl"
            :padding "p-5"
            :class "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"}
           ($ :div {:class "text-center"}
              ($ :div {:class "text-2xl font-mono font-bold text-[#E0B684]"} "$2,450+")
              ($ :div {:class "text-xs text-[#F3EFE7]/62 uppercase tracking-widest mt-1"} "Funds Moved"))
           ($ :div {:class "text-center"}
              ($ :div {:class "text-2xl font-mono font-bold text-[#E0B684]"} "7")
              ($ :div {:class "text-xs text-[#F3EFE7]/62 uppercase tracking-widest mt-1"} "People Helped"))
           ($ :div {:class "text-center"}
              ($ :div {:class "text-2xl font-mono font-bold text-[#E0B684]"} "100%")
              ($ :div {:class "text-xs text-[#F3EFE7]/62 uppercase tracking-widest mt-1"} "Zero Fee Protocol"))
           ($ :div {:class "text-center"}
              ($ :div {:class "text-2xl font-mono font-bold text-[#E0B684]"} "Verified")
              ($ :div {:class "text-xs text-[#F3EFE7]/62 uppercase tracking-widest mt-1"} "EIP-712 Signatures")))

        ;; Links grid
        ($ :div {:class "grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-sm"}
           ($ :div {:class "space-y-3"}
              ($ :div {:class "flex items-center gap-2 group"}
                 ($ :span {:class "holo-cross-badge w-7 h-7 font-serif text-sm"} "✠")
                 ($ :span {:class "font-serif font-bold italic text-lg premium-text-gradient"} "HOPE"))
              ($ :p {:class "text-xs text-[#F3EFE7]/70 leading-relaxed"}
                 "Help Other People Exist — Direct peer-to-peer mutual aid with transparent verification and zero platform fees."))
           ($ :div {:class "space-y-2"}
              ($ :div {:class "font-bold text-xs uppercase tracking-widest text-[#E0B684]"} "Platform")
              ($ :ul {:class "space-y-1.5 text-xs text-[#F3EFE7]/75"}
                 ($ :li ($ :a {:href "/submit" :class "hover:text-white transition-colors"} "Submit a Need"))
                 ($ :li ($ :a {:href "/requests" :class "hover:text-white transition-colors"} "Browse Requests"))
                 ($ :li ($ :a {:href "/orgs" :class "hover:text-white transition-colors"} "Verified Orgs"))
                 ($ :li ($ :a {:href "/stats" :class "hover:text-white transition-colors"} "Statistics"))))
           ($ :div {:class "space-y-2"}
              ($ :div {:class "font-bold text-xs uppercase tracking-widest text-[#E0B684]"} "Resources")
              ($ :ul {:class "space-y-1.5 text-xs text-[#F3EFE7]/75"}
                 ($ :li ($ :a {:href "/about" :class "hover:text-white transition-colors"} "About the Protocol"))
                 ($ :li ($ :a {:href "/categories" :class "hover:text-white transition-colors"} "Aid Taxonomy"))
                 ($ :li ($ :a {:href "/help" :class "hover:text-white transition-colors"} "Emergency Help"))
                 ($ :li ($ :a {:href "/support" :class "hover:text-white transition-colors"} "Support & FAQ"))))
           ($ :div {:class "space-y-2"}
              ($ :div {:class "font-bold text-xs uppercase tracking-widest text-[#E0B684]"} "Protocol")
              ($ :ul {:class "space-y-1.5 text-xs text-[#F3EFE7]/75"}
                 ($ :li ($ :a {:href "https://github.com/ArepoDesir/hope" :target "_blank" :class "hover:text-white transition-colors"} "GitHub Repository ↗"))
                 ($ :li ($ :span {:class "text-[#F3EFE7]/50"} "License: MIT-Functional"))
                 ($ :li ($ :span {:class "text-[#F3EFE7]/50"} "Version: 0.1.0-mach")))))

        ;; Bottom copyright
        ($ :div {:class "pt-6 border-t border-[#F3EFE7]/15 flex flex-col sm:flex-row justify-between items-center text-xs text-[#F3EFE7]/55 gap-3"}
           ($ :p "© 2026 HOPE Protocol. Built with Bun, ClojureScript, UIx, and Reitit.")
           ($ :p "Helping Other People Exist")))))
