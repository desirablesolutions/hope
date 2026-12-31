(ns app.pages.tags
  (:require [clojure.string :as str]
            [uix.core :as uix :refer [defui $]]
            [app.components.surface :as surface :refer [spotlight-card]]
            [app.components.ui :refer [live-request-card]]
            [app.data :as data]
            [app.util :as util]))

(defui tags-view []
  ($ :div {:class "space-y-6"}
     ($ spotlight-card {:variant :strong :spotlight :gold :radius "rounded-3xl" :padding "p-6"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8] mb-2"} "Browse By Topic Tags")
        ($ :p {:class "text-sm text-[#F2EFE8]/75"}
           "Directly access campaigns categorized by situational and medical tags."))

     ($ :div {:class "flex flex-wrap gap-2.5"}
        (for [tag data/base-tags]
          ($ :a {:key (:name tag)
                 :href (str "/tag/" (util/slugify (:name tag)))
                 :class (str surface/pill-class " px-4 py-2.5 text-xs text-[#F2EFE8] hover:text-[#D4A574] font-medium")}
             (str "#" (:name tag)))))))

(defui tag-detail-view [{:keys [tag]}]
  (let [all-campaigns (data/get-campaigns)
        matching (filter (fn [c]
                           (some (fn [t]
                                   (= (str/lower-case (str t))
                                      (str/lower-case (:name tag))))
                                 (or (:topics c) [])))
                         all-campaigns)]
    ($ :div {:class "space-y-6"}
       ($ spotlight-card {:variant :strong :spotlight :gold :radius "rounded-3xl" :padding "p-6" :class "space-y-2"}
          ($ :div {:class "text-xs font-mono text-[#D4A574]"} "Tag Archive")
          ($ :h1 {:class "text-3xl font-serif font-black text-[#F2EFE8]"}
             (str "#" (:name tag)))
          ($ :p {:class "text-sm text-[#F2EFE8]/70"}
             (str "Showing " (count matching) " campaign(s) tagged with #" (:name tag) ".")))

       (if (seq matching)
         ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
            (for [c matching]
              ($ live-request-card {:key (:slug c) :campaign c})))
         ($ spotlight-card {:radius "rounded-2xl" :padding "p-12" :spotlight :pearl
                            :class "text-center text-sm text-[#F2EFE8]/65"}
            "No active campaigns currently tagged under this topic.")))))

(defui topics-view []
  ($ tags-view))
