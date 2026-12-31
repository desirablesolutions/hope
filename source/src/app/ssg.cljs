(ns app.ssg
  (:require [uix.core :as uix :refer [defui $]]
            ["react-dom/server" :as rdom-server]
            [app.router :as router]
            [app.data :as data]
            [app.components.surface :refer [spotlight-card]]
            [app.layouts.main-grid :refer [main-grid-layout]]
            [app.pages.home :refer [home-view]]
            [app.pages.about :refer [about-view help-view support-view]]
            [app.pages.campaign :refer [campaign-view]]
            [app.pages.categories :refer [categories-view category-detail-view]]
            [app.pages.orgs :refer [orgs-view org-detail-view]]
            [app.pages.requests :refer [requests-view]]
            [app.pages.resources :refer [resources-view]]
            [app.pages.stats :refer [stats-view]]
            [app.pages.submit :refer [submit-view]]
            [app.pages.tags :refer [tags-view tag-detail-view topics-view]]
            [app.pages.donee :refer [donee-view]]
            [app.pages.item :refer [item-view]]
            ["fs" :as fs]
            ["path" :as node-path]))

(defn write-output!
  "Writes output content to path creating directories if needed."
  [out-path content]
  (let [dir (.dirname node-path out-path)]
    (when-not (.existsSync fs dir)
      (.mkdirSync fs dir #js {:recursive true}))
    (if (and (exists? js/Bun) (.-write js/Bun))
      (.write js/Bun out-path content)
      (.writeFileSync fs out-path content "utf8"))))

(defn render-page
  "Renders a route record to full HTML document string."
  [{:keys [title name data path] :as route}]
  (let [content-el
        (case name
          :home ($ home-view)
          :about ($ about-view)
          :help ($ help-view)
          :support ($ support-view)
          :campaign-detail ($ campaign-view {:campaign (:campaign data)})
          :categories ($ categories-view)
          :category-detail ($ category-detail-view {:category (:category data)})
          :orgs ($ orgs-view)
          :organizations ($ orgs-view)
          :org-detail ($ org-detail-view {:org (:org data) :slug (:slug data)})
          :profile ($ home-view)
          :requests ($ requests-view)
          :resources ($ resources-view)
          :stats ($ stats-view)
          :submit ($ submit-view)
          :tags ($ tags-view)
          :tag-detail ($ tag-detail-view {:tag (:tag data)})
          :topics ($ topics-view)
          :donee-detail ($ donee-view {:author (:author data)})
          :item-detail ($ item-view {:item (:item data) :campaign (:campaign data) :index (:index data)})
          :not-found ($ spotlight-card {:radius "rounded-3xl" :padding "p-12" :spotlight :terracotta :class "text-center"}
                        ($ :h1 {:class "text-5xl font-serif font-black text-[#D4A574] mb-3"} "404")
                        ($ :p {:class "text-sm text-[#F2EFE8]/70"} "The requested humanitarian relief route could not be found."))
          ($ :div (str "Route: " path)))

        layout-el ($ main-grid-layout
                     {:title title
                      :sidebar-mode (if (= name :campaign-detail) :campaign :global)
                      :sidebar-data (when (= name :campaign-detail) (:campaign data))}
                     content-el)
        html-body (.renderToStaticMarkup rdom-server layout-el)]
    (str "<!DOCTYPE html>\n" html-body)))

(defn copy-dir-sync
  "Recursively copies static directory."
  [src-dir dest-dir]
  (when (.existsSync fs src-dir)
    (.cpSync fs src-dir dest-dir #js {:recursive true})))

(defn ^:export generate!
  "Executes the static-first compilation pipeline across all Reitit routes."
  []
  (js/console.log "\n[SSG Engine] Starting Static Site Generation with Bun & Reitit...")
  (let [routes (router/resolve-all-static-paths)
        dist-dir "dist"
        start-time (js/Date.now)]

    ;; 1. Copy public assets if available, then overlay canonical src/css
    (when (.existsSync fs "public")
      (copy-dir-sync "public" dist-dir))
    (when (.existsSync fs "src/css")
      (copy-dir-sync "src/css" (.join node-path dist-dir "assets" "css")))

    ;; 2. Render each static route
    (doseq [{:keys [path content-type] :as route} routes]
      (let [target-file (cond
                          (= path "/robots.txt")
                          (.join node-path dist-dir "robots.txt")

                          (= path "/")
                          (.join node-path dist-dir "index.html")

                          (= path "/404")
                          (.join node-path dist-dir "404.html")

                          :else
                          (.join node-path dist-dir (subs path 1) "index.html"))
            content (if (= content-type "text/plain")
                      (str "User-agent: *\nDisallow: /_astro/\nDisallow: /assets/js/\nSitemap: https://hope.whoisarepo.space/sitemap.xml\n")
                      (render-page route))]
        (write-output! target-file content)
        (js/console.log (str "  ✓ Rendered " path " -> " target-file))))

    (let [duration (- (js/Date.now) start-time)]
      (js/console.log (str "\n[SSG Engine] Successfully generated " (count routes) " static pages in " duration "ms! 🚀\n"))
      #js {:success true
           :pages (count routes)
           :duration duration})))

;; Direct CLI runner invocation
(when (and (exists? js/process)
           (let [argv (.-argv js/process)
                 script (or (aget argv 1) "")]
             (or (.endsWith script "build.cjs")
                 (.endsWith script "build.js")
                 (.endsWith script "ssg.cljs"))))
  (generate!))
