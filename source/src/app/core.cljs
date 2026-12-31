(ns app.core
  "Lightweight, 60fps progressive enhancement for HOPE static pages:
   1. Delegated SpotlightCard pointer tracker (cached rect, rAF-throttled)
   2. Contained aspect-ratio background image stack with scroll parallax
   3. Pure Canvas 2D interactive hero globe (zero external deps, pauses offscreen)")

(defn- reduced-motion? []
  (boolean
   (and (exists? js/window)
        (.-matchMedia js/window)
        (.-matches (.matchMedia js/window "(prefers-reduced-motion: reduce)")))))

;; ---------------------------------------------------------------------
;; 1. Snappy SpotlightCard Pointer Tracker (cached rect on pointerover)
;; ---------------------------------------------------------------------
(defonce ^:private spot-state (atom {:active-el nil
                                     :rect nil
                                     :raf-id nil
                                     :px 0
                                     :py 0
                                     :bound? false}))

(defn- clear-spot! [^js el]
  (when el
    (.removeAttribute el "data-spot-active")))

(defn- flush-spot! []
  (let [{:keys [active-el rect px py]} @spot-state]
    (swap! spot-state assoc :raf-id nil)
    (when (and active-el rect)
      (let [x (- px (.-left rect))
            y (- py (.-top rect))]
        (.setProperty (.-style active-el) "--mx" (str (.toFixed x 0) "px"))
        (.setProperty (.-style active-el) "--my" (str (.toFixed y 0) "px"))))))

(defn- on-pointer-move [^js evt]
  (let [^js target (.-target evt)
        ^js card (when (and target (.-closest target))
                   (.closest target "[data-spotlight-card]"))
        {:keys [active-el]} @spot-state]
    (if card
      (do
        (when (not= card active-el)
          (clear-spot! active-el)
          (.setAttribute card "data-spot-active" "true")
          (swap! spot-state assoc
                 :active-el card
                 :rect (.getBoundingClientRect card)))
        (swap! spot-state assoc :px (.-clientX evt) :py (.-clientY evt))
        (when-not (:raf-id @spot-state)
          (swap! spot-state assoc
                 :raf-id (.requestAnimationFrame js/window flush-spot!))))
      (when active-el
        (clear-spot! active-el)
        (swap! spot-state assoc :active-el nil :rect nil)))))

(defn- invalidate-rect! []
  (when-let [el (:active-el @spot-state)]
    (swap! spot-state assoc :rect (.getBoundingClientRect el))))

(defn- on-pointer-leave []
  (when-let [rid (:raf-id @spot-state)]
    (.cancelAnimationFrame js/window rid))
  (clear-spot! (:active-el @spot-state))
  (swap! spot-state assoc :active-el nil :rect nil :raf-id nil))

(defn init-spotlight-cards! []
  (when (and (exists? js/document)
             (not (:bound? @spot-state))
             (not (reduced-motion?)))
    (swap! spot-state assoc :bound? true)
    (.addEventListener js/document "pointermove" on-pointer-move #js {:passive true})
    (.addEventListener js/document "pointerleave" on-pointer-leave #js {:passive true})
    (.addEventListener js/window "scroll" invalidate-rect! #js {:passive true})
    (.addEventListener js/window "resize" invalidate-rect! #js {:passive true})))

;; ---------------------------------------------------------------------
;; 2. Scroll-linked Parallax for Contained Background Image Stack
;; ---------------------------------------------------------------------
(defonce ^:private parallax-state (atom {:el nil :raf-id nil :bound? false}))

(defn- flush-parallax! []
  (swap! parallax-state assoc :raf-id nil)
  (when-let [^js el (:el @parallax-state)]
    (let [max-scroll (max 1 (- (or (some-> js/document .-documentElement .-scrollHeight) 0)
                               (or (.-innerHeight js/window) 0)))
          sy (max 0 (or (.-scrollY js/window) 0))
          progress (min 1 (/ sy max-scroll))
          ;; Smooth gentle parallax drift clamped to available stack height
          overflow (max 0 (- (or (.-scrollHeight el) 0) (or (.-innerHeight js/window) 0)))
          offset (* -1 (min (* sy 0.18) (max 0 (* overflow 0.92))))]
      (set! (.-transform (.-style el))
            (str "translate3d(-50%, " (.toFixed offset 1) "px, 0)")))))

(defn- on-parallax-scroll []
  (when-not (:raf-id @parallax-state)
    (swap! parallax-state assoc
           :raf-id (.requestAnimationFrame js/window flush-parallax!))))

(defn init-bg-parallax! []
  (when (and (exists? js/document) (not (reduced-motion?)))
    (when-let [el (.getElementById js/document "hope-bg-parallax")]
      (swap! parallax-state assoc :el el)
      (when-not (:bound? @parallax-state)
        (swap! parallax-state assoc :bound? true)
        (.addEventListener js/window "scroll" on-parallax-scroll #js {:passive true})
        (.addEventListener js/window "resize" on-parallax-scroll #js {:passive true}))
      (flush-parallax!))))

;; ---------------------------------------------------------------------
;; 3. Cute, Silky 60fps Canvas 2D Hero Globe (zero external deps!)
;; ---------------------------------------------------------------------
(def ^:private globe-nodes
  ;; [latDeg lonDeg colorHex]
  [[30.2 -97.7 "#f2c4cf"]   ;; Austin
   [40.7 -74.0 "#e0b684"]   ;; New York
   [51.5 -0.1  "#a8e0cc"]   ;; London
   [19.0 -72.3 "#f2c4cf"]   ;; Port-au-Prince
   [35.6 139.7 "#e0b684"]   ;; Tokyo
   [6.5  3.4   "#a8e0cc"]   ;; Lagos
   [-23.5 -46.6 "#f2c4cf"]  ;; Sao Paulo
   [48.8 2.3   "#e0b684"]   ;; Paris
   [1.3  103.8 "#a8e0cc"]   ;; Singapore
   [-33.8 151.2 "#f2c4cf"]  ;; Sydney
   [28.6 77.2  "#e0b684"]   ;; Delhi
   [37.7 -122.4 "#a8e0cc"]]) ;; SF

(def ^:private globe-arcs
  [[0 1] [1 2] [0 3] [2 7] [7 10] [10 8] [8 4] [4 11] [3 6] [2 5] [5 10] [8 9]])

(defn- project-point [lat-deg lon-deg rot-y rot-x r cx cy]
  (let [deg2rad (/ js/Math.PI 180)
        lat (* lat-deg deg2rad)
        lon (+ (* lon-deg deg2rad) rot-y)
        x0 (* (js/Math.cos lat) (js/Math.sin lon))
        y0 (js/Math.sin lat)
        z0 (* (js/Math.cos lat) (js/Math.cos lon))
        y1 (- (* y0 (js/Math.cos rot-x)) (* z0 (js/Math.sin rot-x)))
        z1 (+ (* y0 (js/Math.sin rot-x)) (* z0 (js/Math.cos rot-x)))]
    #js {:x (+ cx (* x0 r))
         :y (- cy (* y1 r))
         :z z1}))

(defn init-hero-globe! []
  (when (exists? js/document)
    (when-let [^js canvas (.getElementById js/document "globe-canvas")]
      (let [^js ctx (.getContext canvas "2d")
            dpr (min (or (.-devicePixelRatio js/window) 1) 2)
            size (max 180 (or (some-> canvas .-parentElement .-clientWidth) 236))
            _ (set! (.-width canvas) (* size dpr))
            _ (set! (.-height canvas) (* size dpr))
            _ (.setTransform ctx dpr 0 0 dpr 0 0)
            cx (/ size 2)
            cy (/ size 2)
            r (* size 0.43)
            state (atom {:rot-y -0.55
                         :rot-x 0.22
                         :vx 0
                         :vy 0
                         :dragging false
                         :px 0
                         :py 0
                         :visible true
                         :t 0
                         :raf nil})]

        (letfn [(draw-frame! []
                  (.clearRect ctx 0 0 size size)
                  (let [{:keys [rot-y rot-x t]} @state
                        ;; Soft pearlescent frosted ocean sphere
                        bg-grad (.createRadialGradient ctx (- cx (* r 0.32)) (- cy (* r 0.32)) (* r 0.08) cx cy r)]
                    (.addColorStop bg-grad 0 "rgba(255, 248, 238, 0.28)")
                    (.addColorStop bg-grad 0.42 "rgba(62, 86, 70, 0.56)")
                    (.addColorStop bg-grad 0.78 "rgba(30, 42, 34, 0.78)")
                    (.addColorStop bg-grad 1 "rgba(22, 28, 24, 0.9)")
                    (.beginPath ctx)
                    (.arc ctx cx cy r 0 (* 2 js/Math.PI))
                    (set! (.-fillStyle ctx) bg-grad)
                    (.fill ctx)

                    ;; Latitude graticules
                    (set! (.-strokeStyle ctx) "rgba(255, 244, 228, 0.14)")
                    (set! (.-lineWidth ctx) 0.9)
                    (doseq [lat [-60 -30 0 30 60]]
                      (.beginPath ctx)
                      (loop [lon -180 started? false]
                        (when (<= lon 180)
                          (let [^js p (project-point lat lon rot-y rot-x r cx cy)]
                            (if (> (.-z p) -0.05)
                              (do
                                (if started?
                                  (.lineTo ctx (.-x p) (.-y p))
                                  (.moveTo ctx (.-x p) (.-y p)))
                                (recur (+ lon 12) true))
                              (recur (+ lon 12) false)))))
                      (.stroke ctx))

                    ;; Longitude meridians
                    (doseq [lon (range -180 180 30)]
                      (.beginPath ctx)
                      (loop [lat -84 started? false]
                        (when (<= lat 84)
                          (let [^js p (project-point lat lon rot-y rot-x r cx cy)]
                            (if (> (.-z p) -0.05)
                              (do
                                (if started?
                                  (.lineTo ctx (.-x p) (.-y p))
                                  (.moveTo ctx (.-x p) (.-y p)))
                                (recur (+ lat 12) true))
                              (recur (+ lat 12) false)))))
                      (.stroke ctx))

                    ;; Subtle glowing mutual-aid arcs
                    (let [pts (mapv (fn [[lat lon col]]
                                      {:p (project-point lat lon rot-y rot-x r cx cy)
                                       :col col})
                                    globe-nodes)]
                      (set! (.-lineWidth ctx) 1.15)
                      (doseq [[i j] globe-arcs]
                        (let [^js a (:p (nth pts i))
                              ^js b (:p (nth pts j))]
                          (when (and (> (.-z a) -0.1) (> (.-z b) -0.1))
                            (let [mx (* 0.5 (+ (.-x a) (.-x b)))
                                  my (* 0.5 (+ (.-y a) (.-y b)))
                                  dx (- mx cx)
                                  dy (- my cy)
                                  lift 0.24
                                  qx (+ mx (* dx lift))
                                  qy (+ my (* dy lift))]
                              (.beginPath ctx)
                              (.moveTo ctx (.-x a) (.-y a))
                              (.quadraticCurveTo ctx qx qy (.-x b) (.-y b))
                              (set! (.-strokeStyle ctx) "rgba(242, 196, 207, 0.36)")
                              (.stroke ctx)))))

                      ;; Twinkling community nodes
                      (doseq [[idx {:keys [^js p col]}] (map-indexed vector pts)]
                        (when (> (.-z p) -0.05)
                          (let [pulse (+ 0.72 (* 0.28 (js/Math.sin (+ (* t 2.2) idx))))
                                alpha (* pulse (min 1 (+ 0.35 (.-z p))))
                                nr (+ 2.3 (* 1.3 (max 0 (.-z p))))]
                            (.beginPath ctx)
                            (.arc ctx (.-x p) (.-y p) (* nr 2.2) 0 (* 2 js/Math.PI))
                            (set! (.-fillStyle ctx) (str "rgba(255, 232, 200, " (.toFixed (* alpha 0.22) 2) ")"))
                            (.fill ctx)
                            (.beginPath ctx)
                            (.arc ctx (.-x p) (.-y p) nr 0 (* 2 js/Math.PI))
                            (set! (.-fillStyle ctx) col)
                            (.fill ctx)))))

                    ;; Crisp iridescent glass rim highlight
                    (let [rim (.createLinearGradient ctx (- cx r) (- cy r) (+ cx r) (+ cy r))]
                      (.addColorStop rim 0 "rgba(255, 255, 255, 0.52)")
                      (.addColorStop rim 0.45 "rgba(242, 196, 207, 0.28)")
                      (.addColorStop rim 0.78 "rgba(168, 224, 204, 0.32)")
                      (.addColorStop rim 1 "rgba(255, 248, 238, 0.22)")
                      (.beginPath ctx)
                      (.arc ctx cx cy (- r 0.5) 0 (* 2 js/Math.PI))
                      (set! (.-strokeStyle ctx) rim)
                      (set! (.-lineWidth ctx) 1.5)
                      (.stroke ctx))))

                (tick! []
                  (when (and (:visible @state) (not (.-hidden js/document)))
                    (let [{:keys [dragging vx vy rot-y rot-x t]} @state]
                      (if dragging
                        (swap! state update :t + 0.016)
                        (let [nvx (* vx 0.92)
                              nvy (* vy 0.92)
                              nry (+ rot-y 0.0045 nvx)
                              nrx (max -0.45 (min 0.45 (+ rot-x nvy)))]
                          (swap! state assoc :vx nvx :vy nvy :rot-y nry :rot-x nrx :t (+ t 0.016)))))
                    (draw-frame!))
                  (when-not (reduced-motion?)
                    (swap! state assoc :raf (.requestAnimationFrame js/window tick!))))]

          ;; Pointer drag rotation with inertia
          (.addEventListener canvas "pointerdown"
                             (fn [^js e]
                               (swap! state assoc :dragging true :px (.-clientX e) :py (.-clientY e) :vx 0 :vy 0)
                               (when (.-setPointerCapture canvas)
                                 (.setPointerCapture canvas (.-pointerId e)))))
          (.addEventListener canvas "pointermove"
                             (fn [^js e]
                               (when (:dragging @state)
                                 (let [{:keys [px py rot-y rot-x]} @state
                                       dx (* (- (.-clientX e) px) 0.009)
                                       dy (* (- (.-clientY e) py) 0.007)]
                                   (swap! state assoc
                                          :px (.-clientX e)
                                          :py (.-clientY e)
                                          :vx dx
                                          :vy dy
                                          :rot-y (+ rot-y dx)
                                          :rot-x (max -0.45 (min 0.45 (+ rot-x dy))))
                                   (when (reduced-motion?) (draw-frame!))))))
          (let [stop-drag (fn [] (swap! state assoc :dragging false))]
            (.addEventListener canvas "pointerup" stop-drag)
            (.addEventListener canvas "pointercancel" stop-drag))

          ;; Pause animation when scrolled offscreen
          (when (exists? js/IntersectionObserver)
            (let [io (js/IntersectionObserver.
                      (fn [entries]
                        (when-let [^js entry (aget entries 0)]
                          (swap! state assoc :visible (.-isIntersecting entry)))))]
              (.observe io canvas)))

          (draw-frame!)
          (when-not (reduced-motion?)
            (tick!)))))))

(defn ^:export init []
  (init-spotlight-cards!)
  (init-bg-parallax!)
  (init-hero-globe!))
