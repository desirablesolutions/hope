(ns app.core
  "Client-side progressive enhancement for HOPE static pages.
   Attaches a single passive delegated pointer/focus tracker powering the
   React Bits SpotlightCard glassy hover gradient across all surfaces.")

(defonce ^:private spotlight-state (atom {:active-el nil
                                          :raf-id nil
                                          :pending-x 0
                                          :pending-y 0
                                          :pending-el nil
                                          :bound? false}))

(defn- reduced-motion? []
  (boolean
   (and (exists? js/window)
        (.-matchMedia js/window)
        (.-matches (.matchMedia js/window "(prefers-reduced-motion: reduce)")))))

(defn- clear-active! [^js el]
  (when el
    (.removeAttribute el "data-spot-active")))

(defn- apply-spotlight-frame! []
  (let [{:keys [pending-el pending-x pending-y active-el]} @spotlight-state]
    (swap! spotlight-state assoc :raf-id nil)
    (when (and active-el (not= active-el pending-el))
      (clear-active! active-el))
    (when pending-el
      (let [^js rect (.getBoundingClientRect pending-el)
            x (- pending-x (.-left rect))
            y (- pending-y (.-top rect))]
        (.setProperty (.-style pending-el) "--mx" (str (.toFixed x 1) "px"))
        (.setProperty (.-style pending-el) "--my" (str (.toFixed y 1) "px"))
        (.setAttribute pending-el "data-spot-active" "true")
        (swap! spotlight-state assoc :active-el pending-el)))))

(defn- handle-pointer-move [^js evt]
  (let [^js target (.-target evt)
        ^js card (when (and target (.-closest target))
                   (.closest target "[data-spotlight-card]"))]
    (if card
      (do
        (swap! spotlight-state assoc
               :pending-el card
               :pending-x (.-clientX evt)
               :pending-y (.-clientY evt))
        (when-not (:raf-id @spotlight-state)
          (swap! spotlight-state assoc
                 :raf-id (.requestAnimationFrame js/window apply-spotlight-frame!))))
      (when-let [prev (:active-el @spotlight-state)]
        (clear-active! prev)
        (swap! spotlight-state assoc :active-el nil :pending-el nil)))))

(defn- handle-pointer-leave []
  (when-let [raf-id (:raf-id @spotlight-state)]
    (.cancelAnimationFrame js/window raf-id))
  (when-let [prev (:active-el @spotlight-state)]
    (clear-active! prev))
  (swap! spotlight-state assoc :active-el nil :pending-el nil :raf-id nil))

(defn- handle-focus-in [^js evt]
  (let [^js target (.-target evt)
        ^js card (when (and target (.-closest target))
                   (.closest target "[data-spotlight-card]"))]
    (when card
      (.setProperty (.-style card) "--mx" "50%")
      (.setProperty (.-style card) "--my" "35%")
      (.setAttribute card "data-spot-active" "true"))))

(defn- handle-focus-out [^js evt]
  (let [^js target (.-target evt)
        ^js card (when (and target (.-closest target))
                   (.closest target "[data-spotlight-card]"))
        ^js related (.-relatedTarget evt)]
    (when (and card (not (and related (.contains card related))))
      (clear-active! card))))

(defn init-spotlight-cards! []
  (when (and (exists? js/document)
             (not (:bound? @spotlight-state))
             (not (reduced-motion?)))
    (swap! spotlight-state assoc :bound? true)
    (.addEventListener js/document "pointermove" handle-pointer-move #js {:passive true})
    (.addEventListener js/document "pointerleave" handle-pointer-leave #js {:passive true})
    (.addEventListener js/document "focusin" handle-focus-in #js {:passive true})
    (.addEventListener js/document "focusout" handle-focus-out #js {:passive true})))

(defn ^:export init []
  (init-spotlight-cards!))
