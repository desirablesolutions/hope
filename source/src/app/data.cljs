(ns app.data
  (:require [app.data-loader :as loader]
            [app.util :as util]))

(def base-categories
  [{:name "Medical" :icon "fa6-solid:heart-pulse" :color "#e74c3c"}
   {:name "Housing" :icon "fa6-solid:house-chimney" :color "#3498db"}
   {:name "Legal" :icon "fa6-solid:scale-balanced" :color "#9b59b6"}
   {:name "Education" :icon "fa6-solid:graduation-cap" :color "#2ecc71"}
   {:name "Food" :icon "fa6-solid:utensils" :color "#e67e22"}
   {:name "Emergency" :icon "fa6-solid:triangle-exclamation" :color "#e74c3c"}
   {:name "Mental Health" :icon "fa6-solid:brain" :color "#1abc9c"}
   {:name "Transportation" :icon "fa6-solid:car" :color "#f39c12"}
   {:name "Utilities" :icon "fa6-solid:plug" :color "#8e44ad"}
   {:name "Community" :icon "fa6-solid:users" :color "#e84393"}
   {:name "Pets & Animals" :icon "fa6-solid:paw" :color "#d35400"}
   {:name "Accessibility" :icon "fa6-solid:wheelchair" :color "#2980b9"}])

(def base-tags
  [{:name "Surgery"} {:name "Evacuation"} {:name "Rent Assistance"}
   {:name "Groceries"} {:name "Service Dog"} {:name "Wheelchair"}
   {:name "Prescriptions"} {:name "Therapy"} {:name "Immigration"}
   {:name "Disaster Relief"} {:name "Funeral"} {:name "Utility Bills"}])

(def base-nav-links
  [{:name "Home" :url "/" :icon "fa6-solid:house"}
   {:name "Get Help" :url "/help" :icon "fa6-solid:hand-holding-heart"}
   {:name "Categories" :url "/categories" :icon "fa6-solid:table-cells"}
   {:name "Resources" :url "/resources" :icon "fa6-solid:book-open"}
   {:name "Organizations" :url "/orgs" :icon "fa6-solid:building-columns"}
   {:name "About" :url "/about" :icon "fa6-solid:circle-info"}
   {:name "Tags" :url "/tags" :icon "fa6-solid:tags"}
   {:name "Requests" :url "/requests" :icon "fa6-solid:inbox"}
   {:name "Profile" :url "/profile" :icon "fa6-solid:user"}])

(defn get-campaigns []
  (or (loader/load-campaigns) []))

(defn get-organizations []
  (or (loader/load-organizations) {}))

(defn get-site-config []
  (let [toml-data (loader/load-site-config)]
    (merge {:name "HOPE"
            :full-name "Help Other People Exist"
            :tagline "Helping Other People Exist"
            :author "Arepo Desir"
            :version "0.1.0-mach"
            :nav-links base-nav-links
            :categories base-categories
            :tags base-tags}
           toml-data)))
