(ns app.components.surface
  "Canonical DRY frosted glass surface primitives implementing the React Bits
   SpotlightCard pattern with sitewide non-transparent invariance and Tailwind
   composition."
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
  "Composes invariant frosted glass + Tailwind utility classes for any surface."
  [{:keys [variant spotlight interactive? radius padding class]
    :or {variant :card
         spotlight :gold
         interactive? false
         radius "rounded-3xl"
         padding ""}}]
  (join-classes
   "hope-surface"
   "backdrop-blur-glass"
   (get variant-classes variant "")
   (get spotlight-classes spotlight "hope-spot--gold")
   (when interactive? "hope-surface--interactive")
   radius
   padding
   class))

(def inset-class
  "Canonical recessed translucent glass container (never transparent)."
  "hope-surface-inset backdrop-blur-md rounded-xl")

(def pill-class
  "Canonical glistening translucent pill / chip / badge."
  "hope-surface-pill backdrop-blur-md")

(def btn-primary-class
  "hope-btn-primary rounded-xl font-semibold tracking-wide")

(def btn-ghost-class
  "hope-btn-ghost rounded-xl font-semibold text-[#F2EFE8]/90 hover:text-white")

(defn priority->spotlight
  "Maps campaign urgency level to a matching SpotlightCard glow preset."
  [priority]
  (case priority
    "Critical" :terracotta
    "High"     :amber
    "Medium"   :gold
    :emerald))

(defui spotlight-card
  "React Bits-style glassy SpotlightCard with glistening translucent border,
   luminous center sheen, backdrop blur, and pointer-tracked hover gradient.
   Non-transparent by invariant with pure CSS + accessibility fallbacks."
  [{:keys [as variant spotlight interactive? radius padding spotlight-color
           class style children]
    :as props
    :or {as :div
         variant :card
         spotlight :gold
         interactive? false
         radius "rounded-3xl"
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
