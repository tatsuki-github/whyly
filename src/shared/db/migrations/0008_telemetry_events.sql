-- Expand-only migration: zero-PII client error reports & anonymous UI funnel events
CREATE TABLE IF NOT EXISTS client_error_logs (
  id TEXT PRIMARY KEY NOT NULL,
  error_kind TEXT NOT NULL CHECK (
    error_kind IN ('chunk_load', 'window_error', 'unhandled_rejection', 'react_boundary', 'api_fetch')
  ),
  route_pattern TEXT NOT NULL,
  browser_family TEXT NOT NULL,
  message_masked TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_client_error_logs_created_at
  ON client_error_logs(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_client_error_logs_kind_route
  ON client_error_logs(error_kind, route_pattern, created_at DESC);

CREATE TABLE IF NOT EXISTS ui_events (
  id TEXT PRIMARY KEY NOT NULL,
  event_name TEXT NOT NULL CHECK (
    event_name IN (
      'specimen_tab_switch',
      'pricing_checkout_click',
      'pricing_portal_click',
      'print_worksheet_click',
      'mock_test_reveal_click',
      'exam_scope_pin_toggle',
      'share_click'
    )
  ),
  route_pattern TEXT NOT NULL,
  browser_family TEXT NOT NULL,
  detail_tag TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ui_events_created_at
  ON ui_events(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_ui_events_name_created_at
  ON ui_events(event_name, created_at DESC);
