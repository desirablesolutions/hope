(ns app.components.surface
  "Canonical DRY rounded frosted glass surface primitives implementing a snappy
   SpotlightCard pattern with sitewide non-transparent invariance and no-wrap
   button/pill guarantees."
  (:require [clojure.string :as str]
            [uix.core :as uix :refer [defui $]]))

(def variant-classes
  {:card   ""
   :hero   "hope-surface--hero"
   :strong "hope-surface--strong"
   :nav    "hope-surface--nav"
   :footer "hope-surface--footer"})

(def spotlight-classes
  {:gold       "hope-spot--gold"
   :terracotta "hope-spot--terracotta"
   :emerald    "hope-spot--emerald"
   :amber      "hope-spot--amber"
   :pearl      "hope-spot--pearl"})

(defn- join-classes [& parts]
  (->> parts
       (remove str/blank?)
       (str/join " ")))

(defn surface-classes
  "Composes invariant rounded frosted glass + Tailwind utility classes."
  [{:keys [variant spotlight interactive? radius padding class]
    :or {variant :card
         spotlight :gold
         interactive? false
         radius "rounded-[28px]"
         padding ""}}]
  (join-classes
   "hope-surface"
   (get variant-classes variant "")
   (get spotlight-classes spotlight "hope-spot--gold")
   (when interactive? "hope-surface--interactive")
   radius
   padding
   class))

(def inset-class
  "Recessed translucent container (no nested backdrop-filter for 60fps)."
  "hope-surface-inset rounded-2xl")

(def pill-class
  "Glistening rounded-full pill/chip/badge (no-wrap, no nested blur)."
  "hope-surface-pill rounded-full whitespace-nowrap shrink-0")

(def btn-primary-class
  "hope-btn-primary rounded-full whitespace-nowrap shrink-0 font-semibold tracking-wide")

(def btn-ghost-class
  "hope-btn-ghost rounded-full whitespace-nowrap shrink-0 font-semibold text-[#F3EFE7]/90 hover:text-white")

(defn priority->spotlight
  [priority]
  (case priority
    "Critical" :terracotta
    "High"     :amber
    "Medium"   :gold
    :emerald))

(defui spotlight-card
  [{:keys [as variant spotlight interactive? radius padding spotlight-color
           class style children]
    :as props
    :or {as :div
         variant :card
         spotlight :gold
         interactive? false
         radius "rounded-[28px]"
         padding "p-6"}}]
  (let [dom-props (dissoc props
                          :as :variant :spotlight :interactive? :radius
                          :padding :spotlight-color :class :style :children)
        merged-style (cond-> (or style {})
                       spotlight-color (assoc "--spotlight-color" spotlight-color))]
    ($ as (merge dom-props
                 {:data-spotlight-card "true"
                  :class (surface-classes {:variant variant
                                           :spotlight spotlight
                                           :interactive? interactive?
                                           :radius radius
                                           :padding padding
                                           :class class})
                  :style (when (seq merged-style) merged-style)})
       children)))

(defui surface-inset
  [{:keys [as class children]
    :as props
    :or {as :div}}]
  (let [dom-props (dissoc props :as :class :children)]
    ($ as (merge dom-props
                 {:class (join-classes inset-class class)})
       children)))

(defui surface-pill
  [{:keys [as class children]
    :as props
    :or {as :span}}]
  (let [dom-props (dissoc props :as :class :children)]
    ($ as (merge dom-props
                 {:class (join-classes pill-class class)})
       children)))
