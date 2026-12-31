(ns app.layouts.root
  (:require [uix.core :as uix :refer [defui $]]))

(def tailwind-config-js
  "tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          hope: {
            canvas: '#171B18',
            deep: '#111512',
            surface: '#1F2421',
            sand: '#F2EFE8',
            gold: '#D4A574',
            terracotta: '#8C3F23',
            forest: '#2E4032'
          }
        },
        fontFamily: {
          sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
          serif: ['Libre Baskerville', 'Georgia', 'serif'],
          mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
        },
        backdropBlur: {
          glass: '22px',
          'glass-strong': '28px'
        }
      }
    }
  };")

(defui ambient-background [{:keys [image] :or {image "/hope-community.jpg"}}]
  ($ :div {:class "hope-ambient-shell" :aria-hidden "true"}
     ($ :div {:class "hope-ambient-photo"
              :style {"--hope-bg-image" (str "url('" image "')")}})
     ($ :div {:class "hope-ambient-orb hope-ambient-orb--warm"})
     ($ :div {:class "hope-ambient-orb hope-ambient-orb--earth"})
     ($ :div {:class "hope-ambient-scrim"})))

(defui root-layout [{:keys [title description bg-image children]
                     :or {title "HOPE — Help Other People Exist"
                          description "Mutual aid and transparent humanitarian coordination platform."
                          bg-image "/hope-community.jpg"}}]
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
        ($ :script {:src "https://cdn.tailwindcss.com"})
        ($ :script {:dangerouslySetInnerHTML {:__html tailwind-config-js}})
        ($ :link {:rel "stylesheet" :href "/assets/css/hope.css"})
        ($ :link {:rel "stylesheet" :href "/assets/css/skeuomorphic.css"})
        ($ :script {:type "module" :src "/assets/js/main.js"}))
     ($ :body {:class "min-h-screen bg-[#171B18] text-[#F2EFE8] antialiased selection:bg-[#8C3F23] selection:text-white font-sans relative"}
        ($ ambient-background {:image bg-image})
        ($ :div#app {:class "relative z-0"}
           children))))
