CREATE TABLE events (id INTEGER PRIMARY KEY, at TEXT NOT NULL DEFAULT (datetime('now')), session TEXT NOT NULL, kind TEXT NOT NULL, week INTEGER NOT NULL, hotels INTEGER, worth INTEGER, level TEXT, story TEXT, visit INTEGER, day INTEGER);
CREATE INDEX events_kind ON events (kind, week);
CREATE INDEX events_session ON events (session);
