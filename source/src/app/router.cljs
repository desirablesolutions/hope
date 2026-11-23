(ns app.router
  (:require [reitit.core :as r]
            [app.data :as data]
            [app.util :as util]))

(def routes
  [["/"
    {:name :home
     :title "HOPE — Help Other People Exist"
     :static-paths (fn [] ["/"])}]

   ["/about"
    {:name :about
     :title "About — HOPE"
     :static-paths (fn [] ["/about"])}]

   ["/campaign/:slug"
    {:name :campaign-detail
     :title "Campaign Details — HOPE"
     :static-paths (fn []
                     (map (fn [c]
                            {:path (str "/campaign/" (:slug c))
                             :params {:slug (:slug c)}
                             :data {:campaign c}})
                          (data/get-campaigns)))}]

   ["/categories"
    {:name :categories
     :title "Aid Categories — HOPE"
     :static-paths (fn [] ["/categories"])}]

   ["/category/:slug"
    {:name :category-detail
     :title "Category Requests — HOPE"
     :static-paths (fn []
                     (map (fn [cat]
                            (let [slug (util/slugify (:name cat))]
                              {:path (str "/category/" slug)
                               :params {:slug slug}
                               :data {:category cat}}))
                          data/base-categories))}]

   ["/donee/:wallet"
    {:name :donee-detail
     :title "Beneficiary Profile — HOPE"
     :static-paths (fn []
                     (let [campaigns (data/get-campaigns)
                           authors (distinct (keep :author campaigns))]
                       (map (fn [author]
                              (let [wallet (str "0x" (util/slugify author) "aB9")]
                                {:path (str "/donee/" wallet)
                                 :params {:wallet wallet}
                                 :data {:author author}}))
                            authors)))}]

   ["/help"
    {:name :help
     :title "Get Help — HOPE"
     :static-paths (fn [] ["/help"])}]

   ["/item/:id"
    {:name :item-detail
     :title "Ledger Item — HOPE"
     :static-paths (fn []
                     (for [c (data/get-campaigns)
                           [idx item] (map-indexed vector (or (:ledger c) []))]
                       {:path (str "/item/" (:slug c) "-" idx)
                        :params {:id (str (:slug c) "-" idx)}
                        :data {:item item :campaign c :index idx}}))}]

   ["/organizations"
    {:name :organizations
     :title "Verified Relief Organizations — HOPE"
     :static-paths (fn [] ["/organizations"])}]

   ["/orgs"
    {:name :orgs
     :title "Verified Relief Organizations — HOPE"
     :static-paths (fn [] ["/orgs"])}]

   ["/org/:slug"
    {:name :org-detail
     :title "Organization Details — HOPE"
     :static-paths (fn []
                     (map (fn [[slug org]]
                            {:path (str "/org/" (name slug))
                             :params {:slug (name slug)}
                             :data {:org org :slug (name slug)}})
                          (data/get-organizations)))}]

   ["/profile"
    {:name :profile
     :title "Profile — HOPE"
     :static-paths (fn [] ["/profile"])}]

   ["/requests"
    {:name :requests
     :title "Active Aid Requests — HOPE"
     :static-paths (fn [] ["/requests"])}]

   ["/resources"
    {:name :resources
     :title "Humanitarian Resources — HOPE"
     :static-paths (fn [] ["/resources"])}]

   ["/stats"
    {:name :stats
     :title "Network Statistics — HOPE"
     :static-paths (fn [] ["/stats"])}]

   ["/submit"
    {:name :submit
     :title "Submit Aid Request — HOPE"
     :static-paths (fn [] ["/submit"])}]

   ["/support"
    {:name :support
     :title "Support & FAQ — HOPE"
     :static-paths (fn [] ["/support"])}]

   ["/tags"
    {:name :tags
     :title "Aid Request Tags — HOPE"
     :static-paths (fn [] ["/tags"])}]

   ["/tag/:slug"
    {:name :tag-detail
     :title "Tagged Requests — HOPE"
     :static-paths (fn []
                     (map (fn [tag]
                            (let [slug (util/slugify (:name tag))]
                              {:path (str "/tag/" slug)
                               :params {:slug slug}
                               :data {:tag tag}}))
                          data/base-tags))}]

   ["/topics"
    {:name :topics
     :title "Topics Catalog — HOPE"
     :static-paths (fn [] ["/topics"])}]

   ["/404"
    {:name :not-found
     :title "Page Not Found — HOPE"
     :static-paths (fn [] ["/404"])}]

   ["/robots.txt"
    {:name :robots
     :title "Robots File"
     :content-type "text/plain"
     :static-paths (fn [] ["/robots.txt"])}]])

(def router
  (r/router routes))

(defn resolve-all-static-paths
  "Flattens and computes every static page path to be exported by the SSG engine."
  []
  (reduce
   (fn [acc [_ match-data]]
     (if-let [paths-fn (:static-paths match-data)]
       (let [results (paths-fn)]
         (into acc
               (map (fn [item]
                      (if (string? item)
                        {:path item
                         :name (:name match-data)
                         :title (:title match-data)
                         :content-type (:content-type match-data "text/html")}
                        (merge {:name (:name match-data)
                                :title (:title match-data)
                                :content-type (:content-type match-data "text/html")}
                               item)))
                    results)))
       acc))
   []
   routes))
