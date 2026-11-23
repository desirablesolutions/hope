(ns app.pages.tags
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.ui :refer [live-request-card]]
            [app.data :as data]
            [app.util :as util]))

(defui tags-view []
  ($ :div {:class "space-y-6"}
     ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl"}
        ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9] mb-2"} "Browse By Topic Tags")
        ($ :p {:class "text-sm text-[#E8E4D9]/70"}
           "Directly access campaigns categorized by situational and medical tags."))

     ($ :div {:class "flex flex-wrap gap-2.5"}
        (for [tag data/base-tags]
          ($ :a {:key (:name tag)
                 :href (str "/tag/" (util/slugify (:name tag)))
                 :class "px-4 py-2.5 rounded-xl bg-[#242825] border border-[#2E4032] hover:border-[#D4A574]/60 text-xs text-[#E8E4D9] hover:text-[#D4A574] transition-all shadow-md"}
             (str "#" (:name tag)))))))

(defui tag-detail-view [{:keys [tag]}]
  (let [all-campaigns (data/get-campaigns)
        matching (filter (fn [c]
                           (some (fn [t]
                                   (= (clojure.string/lower-case (str t))
                                      (clojure.string/lower-case (:name tag))))
                                 (or (:topics c) [])))
                         all-campaigns)]
    ($ :div {:class "space-y-6"}
       ($ :div {:class "skeuo-card p-6 bg-[#242825] border border-[#2E4032] rounded-3xl shadow-xl space-y-2"}
          ($ :div {:class "text-xs font-mono text-[#D4A574]"} "Tag Archive")
          ($ :h1 {:class "text-3xl font-serif font-black text-[#E8E4D9]"}
             (str "#" (:name tag)))
          ($ :p {:class "text-sm text-[#E8E4D9]/60"}
             (str "Showing " (count matching) " campaign(s) tagged with #" (:name tag) ".")))

       (if (seq matching)
         ($ :div {:class "grid grid-cols-1 md:grid-cols-2 gap-4"}
            (for [c matching]
              ($ live-request-card {:key (:slug c) :campaign c})))
         ($ :div {:class "p-12 text-center rounded-2xl bg-[#242825] border border-[#2E4032] text-sm text-[#E8E4D9]/50"}
            "No active campaigns currently tagged under this topic.")))))

(defui topics-view []
  ($ tags-view))
