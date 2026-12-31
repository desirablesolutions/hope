(ns app.layouts.root
  (:require [uix.core :as uix :refer [defui $]]))

(def bg-slides
  ["/hope-bg-1.jpg"
   "/hope-bg-2.jpg"
   "/hope-bg-3.jpg"
   "/hope-bg-4.jpg"
   "/hope-bg-5.jpg"
   "/hope-bg-6.jpg"
   "/hope-bg-7.jpg"])

(defui background-carousel []
  ($ :div {:id "hope-bg" :class "hope-bg-carousel" :aria-hidden "true"}
     (for [[idx src] (map-indexed vector bg-slides)]
       ($ :img {:key src
                :src src
                :alt ""
                :decoding "async"
                :loading (if (zero? idx) "eager" "lazy")
                :class (str "hope-bg-slide" (when (zero? idx) " active"))}))
     ($ :div {:class "hope-bg-tint"})))

(defui root-layout [{:keys [title description children]
                     :or {title "HOPE — Help Other People Exist"
                          description "Mutual aid and transparent humanitarian coordination platform."}}]
  ($ :html {:lang "en" :class "dark"}
     ($ :head
        ($ :meta {:char-set "UTF-8"})
        ($ :meta {:name "viewport" :content "width=device-width, initial-scale=1.0"})
        ($ :title title)
        ($ :meta {:name "description" :content description})
        ($ :meta {:name "color-scheme" :content "dark light"})
        ($ :link {:rel "preconnect" :href "https://fonts.googleapis.com"})
        ($ :link {:rel "preconnect" :href "https://fonts.gstatic.com" :cross-origin "anonymous"})
        ($ :link {:rel "stylesheet" :href "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap"})
        ($ :link {:rel "stylesheet" :href "/assets/css/tailwind.css"})
        ($ :link {:rel "stylesheet" :href "/assets/css/hope.css"})
        ($ :link {:rel "stylesheet" :href "/assets/css/skeuomorphic.css"})
        ($ :script {:defer true :src "/assets/js/main.js"}))
     ($ :body {:class "min-h-screen bg-[#161A17] text-[#F3EFE7] antialiased selection:bg-[#8C3F23] selection:text-white font-sans relative"}
        ($ background-carousel)
        ($ :div#app {:class "relative z-0"}
           children))))
