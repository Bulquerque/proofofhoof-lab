-- SQLite. One row per source observation, after human site matching.
-- Bind :as_of to one ISO date. NULL means unknown, never false.
-- Exclude unlinked records from site counts but report their volume.
WITH snapshot AS (
    SELECT NULLIF(trim(site_id), '') AS id, active
    FROM observations WHERE as_of = :as_of
), sites AS (
    SELECT id, min(active) AS lo, max(active) AS hi
    FROM snapshot WHERE id IS NOT NULL GROUP BY id
)
SELECT count(*) AS linked_sites,
       count(CASE WHEN lo = 1 THEN 1 END) AS confirmed_active,
       count(CASE WHEN hi = 0 THEN 1 END) AS confirmed_inactive,
       count(CASE WHEN lo <> hi THEN 1 END) AS disputed,
       count(CASE WHEN lo IS NULL THEN 1 END) AS unknown,
       (SELECT count(*) FROM snapshot WHERE id IS NULL) AS unlinked_rows
FROM sites;
