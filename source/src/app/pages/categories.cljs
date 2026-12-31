(ns app.pages.categories
  (:require [clojure.string :as str]
            [uix.core :as uix :refer [defui $]]
            [app.components.surface :refer [spotlight-card]]
            [app.components.ui :refer [live-request-card]]
            [app.data :as data]
            [app.util :as util]))

(defui categories-view []
  ($ :div {:class "space-y-6"}
     ($ spotlight-card {:variant :strong :spotlight :gold :radius "rounded-3xl" :padding "p-6"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8] mb-2"} "Aid Taxonomy & Categories")
        ($ :p {:class "text-sm text-[#F2EFE8]/75"}
           "Explore humanitarian relief opportunities categorized by operational classification."))

     ($ :div {:class "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"}
        (for [cat data/base-categories]
          ($ spotlight-card
             {:as :a
              :key (:name cat)
              :href (str "/category/" (util/slugify (:name cat)))
              :interactive? true
              :spotlight :gold
              :radius "rounded-2xl"
              :padding "p-5"
              :class "block group"}
             ($ :div {:class "w-8 h-8 rounded-lg mb-3 flex items-center justify-center border border-white/15 shadow-inner"
                      :style {:background-color (str (:color cat) "28")
                              :color (:color cat)}}
                "✦")
             ($ :h3 {:class "font-serif font-bold text-base text-[#F2EFE8] group-hover:text-[#D4A574] transition-colors"}
                (:name cat))
             ($ :span {:class "text-xs text-[#F2EFE8]/55 mt-1 block"} "Browse verified requests →"))))))

(defui category-detail-view [{:keys [category]}]
  (let [all-campaigns (data/get-campaigns)
        matching (filter (fn [c]
                           (some (fn [t]
                                   (str/includes?
                                    (str/lower-case (str t))
                                    (str/lower-case (:name category))))
                                 (or (:topics c) [])))
                         all-campaigns)]
    ($ :div {:class "space-y-6"}
       ($ spotlight-card {:variant :strong :spotlight :gold :radius "rounded-3xl" :padding "p-6" :class "space-y-2"}
          ($ :div {:class "flex items-center gap-2 text-xs font-mono text-[#D4A574]"}
             ($ :a {:href "/categories" :class "hover:underline"} "Categories")
             ($ :span "•")
             ($ :span (:name category)))
          ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8]"}
             (str (:name category) " Relief Requests"))
          ($ :p {:class "text-sm text-[#F2EFE8]/70"}
             (str "Showing " (count matching) " verified request(s) under this sector.")))

       (if (seq matching)
         ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
            (for [c matching]
              ($ live-request-card {:key (:slug c) :campaign c})))
         ($ spotlight-card {:radius "rounded-2xl" :padding "p-12" :spotlight :pearl
                            :class "text-center text-sm text-[#F2EFE8]/65"}
            "No active campaigns currently open in this category.")))))
