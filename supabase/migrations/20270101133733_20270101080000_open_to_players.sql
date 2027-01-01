/*
# Phủ Hách Hòa — open to players, part 3/3 (migration 17 of 18)

1. Sample records from the original seed removed from the shared admin document. Real
   entries, notices, shops and map notes stay.

2. The import marker row: the legacy import is closed.

3. Notes
- Applied verbatim from the project's shipped migration set (part 3 of 3).
*/

-- Sample records from the original seed. Real entries, notices, shops and map notes stay.
UPDATE public.site_states AS s
SET data = s.data || (
  SELECT jsonb_object_agg(k.key, (
    SELECT coalesce(jsonb_agg(item ORDER BY pos), '[]'::jsonb)
    FROM jsonb_array_elements(k.value) WITH ORDINALITY AS e(item, pos)
    WHERE NOT (
      coalesce(item->>'id', '') IN (
        'rm_1', 'wl_1', 'wl_2', 'tx_1', 'tx_2', 'oc_1', 'oc_2', 'oc_3', 'cq_1', 'cq_2', 'cp_1', 'cp_2',
        'dd_1', 'ord_101', 'pc_1', 'vl_1', 'st_1', 'mp_1', 'mp_2'
      ) AND (item::text LIKE '%Mẫu%' OR item::text LIKE '%mẫu%')
    )
  ))
  FROM jsonb_each(s.data) AS k
  WHERE jsonb_typeof(k.value) = 'array' AND k.key IN (
    'rumors', 'wallets', 'ledgerTx', 'ocRoster', 'cgcQuests', 'cgcPlayers', 'deductions',
    'mtadOrders', 'postChecks', 'violations', 'settlements', 'mtadProfiles'
  )
)
WHERE s.key = 'admin_state' AND s.data ? 'rumors';

INSERT INTO phh_migration.import_status (imported_at) VALUES (now()) ON CONFLICT DO NOTHING;
