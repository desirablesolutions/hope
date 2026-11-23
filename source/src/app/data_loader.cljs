(ns app.data-loader
  (:require [clojure.string :as str]
            [cljs.reader :as reader]
            ["fs" :as fs]
            ["path" :as path]))

(defn read-file-sync
  "Reads a file synchronously using Bun or Node fs."
  [filepath]
  (try
    (.readFileSync fs filepath "utf8")
    (catch :default e
      (js/console.warn (str "Data loader warning reading " filepath ": " (.-message e)))
      nil)))

(defn parse-edn
  "Parses an EDN string safely."
  [s]
  (when (and s (not (str/blank? s)))
    (reader/read-string s)))

(defn parse-toml
  "Parses a TOML string utilizing native Bun.TOML if available."
  [s]
  (when (and s (not (str/blank? s)))
    (if (and (exists? js/Bun) (.-TOML js/Bun))
      (js->clj (.parse (.-TOML js/Bun) s) :keywordize-keys true)
      {})))

(defn load-campaigns
  "Loads all verified campaigns from the EDN data store."
  []
  (or (some-> (read-file-sync "data/campaigns.edn") parse-edn)
      (some-> (read-file-sync "hope/source/data/campaigns.edn") parse-edn)
      []))

(defn load-organizations
  "Loads relief organizations registry."
  []
  (or (some-> (read-file-sync "data/organizations.edn") parse-edn)
      (some-> (read-file-sync "hope/source/data/organizations.edn") parse-edn)
      {}))

(defn load-site-config
  "Loads site configuration from TOML with sensible defaults."
  []
  (let [parsed (or (some-> (read-file-sync "data/site.toml") parse-toml)
                   (some-> (read-file-sync "hope/source/data/site.toml") parse-toml)
                   {})]
    (merge {:name "HOPE"
            :full-name "Help Other People Exist"
            :tagline "Helping Other People Exist"
            :author "Arepo Desir"
            :version "0.1.0-mach"}
           parsed)))
