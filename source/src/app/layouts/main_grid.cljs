(ns app.layouts.main-grid
  (:require [uix.core :as uix :refer [defui $]]
            [app.components.navbar :refer [navbar]]
            [app.components.footer :refer [footer]]
            [app.components.sidebar :refer [sidebar]]
            [app.layouts.root :refer [root-layout]]))

(defui main-grid-layout [{:keys [title description sidebar-mode sidebar-data children]
                          :or {sidebar-mode :global}}]
  ($ root-layout {:title title :description description}
     ($ :div {:class "min-h-screen flex flex-col justify-between"}
        ($ :div
           ($ navbar)
           ($ :div {:class "max-w-6xl mx-auto px-4 py-8"}
              ($ :div {:class "grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start"}
                 ($ sidebar {:mode sidebar-mode :data sidebar-data})
                 ($ :main {:class "w-full overflow-hidden space-y-6"}
                    children))))
        ($ footer))))
