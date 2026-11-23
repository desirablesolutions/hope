(ns app.util
  (:require [clojure.string :as str]
            [cljs.reader :as reader]))

(def browser?
  (boolean (and (exists? js/window) (exists? js/document))))

(def bun?
  (boolean (exists? js/Bun)))

(defn slugify
  "Converts string into URL-friendly kebab-case slug."
  [s]
  (when s
    (-> (str s)
        str/lower-case
        str/trim
        (str/replace #"[^\w\s-]" "")
        (str/replace #"[\s_-]+" "-")
        (str/replace #"^-+|-+$" ""))))

(defn truncate
  "Truncates text at max-len appending ellipsis if required."
  [s max-len]
  (if (and s (> (count s) max-len))
    (str (subs s 0 (max 0 (- max-len 3))) "...")
    (or s "")))

(defn format-currency
  "Formats a numeric amount with commas."
  [amount]
  (let [num (or amount 0)]
    (if (exists? js/Intl)
      (.format (js/Intl.NumberFormat. "en-US") num)
      (str num))))

(defn url-join
  "Joins path segments safely."
  [& parts]
  (let [clean-parts (->> parts
                         (remove nil?)
                         (map str)
                         (map #(str/replace % #"^/+|/+$" ""))
                         (remove str/blank?))]
    (str "/" (str/join "/" clean-parts))))

(defn fetch-json
  "Isomorphic JSON fetcher returning a promise resolving to Clojure data."
  [url opts]
  (-> (js/fetch url (clj->js opts))
      (.then (fn [^js resp]
               (if (.-ok resp)
                 (.json resp)
                 (throw (js/Error. (str "HTTP Error: " (.-status resp)))))))
      (.then (fn [js-data]
               (js->clj js-data :keywordize-keys true)))))
