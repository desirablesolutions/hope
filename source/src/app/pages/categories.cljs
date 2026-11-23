(ns app.pages.categories
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.ui :refer [live-request-card]]
            [app.data :as data]
            [app.util :as util]))

(defui categories-view []
  ($ :div {:class "space-y-6"}
     ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9] mb-2"} "Aid Taxonomy & Categories")
        ($ :p {:class "text-sm text-[#E8E4D9]/70"}
           "Explore humanitarian relief opportunities categorized by operational classification."))

     ($ :div {:class "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"}
        (for [cat data/base-categories]
          ($ :a {:key (:name cat)
                 :href (str "/category/" (util/slugify (:name cat)))
                 :class "p-5 rounded-2xl bg-[#242825] border border-[#2E4032] hover:border-[#D4A574]/50 transition-all shadow-md group"}
             ($ :div {:class "w-8 h-8 rounded-lg mb-3 flex items-center justify-center shadow-inner"
                      :style {:background-color (str (:color cat) "20")
                              :color (:color cat)}}
                "✦")
             ($ :h3 {:class "font-serif font-bold text-base text-[#E8E4D9] group-hover:text-[#D4A574] transition-colors"}
                (:name cat))
             ($ :span {:class "text-xs text-[#E8E4D9]/40 mt-1 block"} "Browse verified requests →"))))))

(defui category-detail-view [{:keys [category]}]
  (let [all-campaigns (data/get-campaigns)
        matching (filter (fn [c]
                           (some (fn [t]
                                   (clojure.string/includes?
                                    (clojure.string/lower-case (str t))
                                    (clojure.string/lower-case (:name category))))
                                 (or (:topics c) [])))
                         all-campaigns)]
    ($ :div {:class "space-y-6"}
       ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-2"}
          ($ :div {:class "flex items-center gap-2 text-xs font-mono text-[#D4A574]"}
             ($ :a {:href "/categories" :class "hover:underline"} "Categories")
             ($ :span "•")
             ($ :span (:name category)))
          ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9]"}
             (str (:name category) " Relief Requests"))
          ($ :p {:class "text-sm text-[#E8E4D9]/60"}
             (str "Showing " (count matching) " verified request(s) under this sector.")))

       (if (seq matching)
         ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
            (for [c matching]
              ($ live-request-card {:key (:slug c) :campaign c})))
         ($ :div {:class "p-12 text-center rounded-2xl bg-[#242825] border border-[#2E4032] text-sm text-[#E8E4D9]/50"}
            "No active campaigns currently open in this category.")))))
