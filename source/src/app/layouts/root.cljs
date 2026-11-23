(ns app.layouts.root
  (:require [uix.core :as uix :refer [defui $]]))

(defui root-layout [{:keys [title description children]
                     :or {title "HOPE — Help Other People Exist"
                          description "Mutual aid and transparent humanitarian coordination platform."}}]
  ($ :html {:lang "en"}
     ($ :head
        ($ :meta {:char-set "UTF-8"})
        ($ :meta {:name "viewport" :content "width=device-width, initial-scale=1.0"})
        ($ :title title)
        ($ :meta {:name "description" :content description})
        ($ :link {:rel "preconnect" :href "https://fonts.googleapis.com"})
        ($ :link {:rel "preconnect" :href "https://fonts.gstatic.com" :cross-origin "anonymous"})
        ($ :link {:rel "stylesheet" :href "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap"})
        ($ :script {:src "https://cdn.tailwindcss.com"})
        ($ :link {:rel "stylesheet" :href "/assets/css/hope.css"})
        ($ :link {:rel "stylesheet" :href "/assets/css/skeuomorphic.css"})
        ($ :script {:type "module" :src "/assets/js/main.js"}))
     ($ :body {:class "min-h-screen bg-[#1B1E1C] text-[#E8E4D9] antialiased selection:bg-[#8C3F23] selection:text-white font-sans"}
        ($ :div#app
           children))))
