(ns app.core
  (:require [uix.core :as uix :refer [defui $]]
            [uix.dom :as uix.dom]))

(defn ^:export init []
  (js/console.log "HOPE UIx Framework Initialized on Bun / Shadow-CLJS."))
