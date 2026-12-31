(ns app.components.navbar
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card]]
            [app.data :as data]))

(defui navbar []
  (let [nav-links data/base-nav-links]
    ($ :nav {:class "sticky top-4 z-50 max-w-5xl mx-auto px-4"}
       ($ spotlight-card
          {:variant :nav
           :spotlight :pearl
           :radius "rounded-2xl"
           :padding "px-6 py-3"
           :class "flex items-center justify-between"}
          ($ :a {:href "/" :class "flex items-center gap-2 group"}
             ($ :span {:class "w-8 h-8 rounded-lg bg-gradient-to-br from-[#8C3F23] to-[#D4A574] flex items-center justify-center font-serif font-black text-white text-base shadow-inner group-hover:scale-105 transition-transform"} "H")
             ($ :span {:class "font-serif font-bold text-xl tracking-tight text-[#F2EFE8]"} "HOPE"))

          ($ :div {:class "hidden md:flex items-center gap-5 text-sm font-medium"}
             (for [link nav-links]
               ($ :a {:key (:url link)
                      :href (:url link)
                      :class "text-[#F2EFE8]/75 hover:text-[#D4A574] transition-colors"}
                  (:name link))))

          ($ :div {:class "flex items-center gap-3"}
             ($ :a {:href "/submit"
                    :class (str surface/btn-primary-class " px-3.5 py-1.5 text-xs uppercase tracking-wider")}
                "Submit Need")
             ($ :a {:href "/support"
                    :class (str surface/btn-ghost-class " px-3 py-1.5 text-xs")}
                "Donate"))))))
