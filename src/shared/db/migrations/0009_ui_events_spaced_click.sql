-- Expand-only migration: add spaced_next_click to ui_events CHECK constraint while preserving rows.
CREATE TABLE IF NOT EXISTS ui_events_new (
  id TEXT PRIMARY KEY NOT NULL,
  event_name TEXT NOT NULL CHECK (
    event_name IN (
      'specimen_tab_switch',
      'pricing_checkout_click',
      'pricing_portal_click',
      'print_worksheet_click',
      'mock_test_reveal_click',
      'exam_scope_pin_toggle',
      'share_click',
      'spaced_next_click'
    )
  ),
  route_pattern TEXT NOT NULL,
  browser_family TEXT NOT NULL,
  detail_tag TEXT,
  created_at TEXT NOT NULL
);

INSERT INTO ui_events_new (id, event_name, route_pattern, browser_family, detail_tag, created_at)
SELECT id, event_name, route_pattern, browser_family, detail_tag, created_at
FROM ui_events;

DROP TABLE ui_events;

ALTER TABLE ui_events_new RENAME TO ui_events;

CREATE INDEX IF NOT EXISTS idx_ui_events_created_at
  ON ui_events(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_ui_events_name_created_at
  ON ui_events(event_name, created_at DESC);
