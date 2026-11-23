(ns app.components.navbar
  (:require [uix.core :as uix :refer [defui $]]
            [app.data :as data]))

(defui navbar []
  (let [nav-links data/base-nav-links]
    ($ :nav {:class "sticky top-4 z-50 max-w-5xl mx-auto px-4"}
       ($ :div {:class "backdrop-blur-md bg-[#1B1E1C]/80 border border-[#2E4032] rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl"}
          ($ :a {:href "/" :class "flex items-center gap-2 group"}
             ($ :span {:class "w-8 h-8 rounded-lg bg-gradient-to-br from-[#8C3F23] to-[#D4A574] flex items-center justify-center font-serif font-black text-white text-base shadow-inner group-hover:scale-105 transition-transform"} "H")
             ($ :span {:class "font-serif font-bold text-xl tracking-tight text-[#E8E4D9]"} "HOPE"))

          ($ :div {:class "hidden md:flex items-center gap-5 text-sm font-medium"}
             (for [link nav-links]
               ($ :a {:key (:url link)
                      :href (:url link)
                      :class "text-[#E8E4D9]/70 hover:text-[#D4A574] transition-colors"}
                  (:name link))))

          ($ :div {:class "flex items-center gap-3"}
             ($ :a {:href "/submit"
                    :class "px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8C3F23] to-[#8C3F23]/80 hover:from-[#8C3F23]/90 hover:to-[#8C3F23] text-white text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-95"}
                "Submit Need")
             ($ :a {:href "/support"
                    :class "px-3 py-1.5 rounded-xl border border-[#2E4032] hover:border-[#D4A574]/40 text-[#E8E4D9]/80 text-xs font-medium transition-colors"}
                "Donate"))))))
