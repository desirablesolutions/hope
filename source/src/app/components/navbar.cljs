(ns app.components.navbar
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card]]
            [app.data :as data]))

(defui navbar []
  (let [nav-links data/base-nav-links]
    ($ :nav {:class "sticky top-4 z-50 max-w-6xl mx-auto px-4"}
       ($ spotlight-card
          {:variant :nav
           :spotlight :pearl
           :radius "rounded-full"
           :padding "px-4 sm:px-5 py-2.5"
           :class "flex items-center justify-between gap-3"}
          ($ :a {:href "/" :class "flex items-center gap-2 group shrink-0 whitespace-nowrap"}
             ($ :span {:class "holo-cross-badge w-8 h-8 font-serif text-base"} "✠")
             ($ :span {:class "font-serif font-bold italic text-lg tracking-tight text-[#F3EFE7]"} "HOPE"))

          ($ :div {:class "hidden lg:flex items-center gap-3 xl:gap-4 text-xs font-medium"}
             (for [link nav-links]
               ($ :a {:key (:url link)
                      :href (:url link)
                      :class "whitespace-nowrap shrink-0 px-2 py-1 rounded-full text-[#F3EFE7]/78 hover:text-[#E0B684] hover:bg-white/10 transition-colors"}
                  (:name link))))

          ($ :div {:class "flex items-center gap-2 shrink-0"}
             ($ :a {:href "/submit"
                    :class (str surface/btn-primary-class " px-4 py-1.5 text-xs")}
                "Submit Need")
             ($ :a {:href "/support"
                    :class (str surface/btn-ghost-class " px-3.5 py-1.5 text-xs")}
                "Donate"))))))
