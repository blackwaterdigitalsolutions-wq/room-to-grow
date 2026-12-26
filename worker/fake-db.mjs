// A stand-in for the saves table in D1, for tests only. The game never loads this.
import { DatabaseSync } from 'node:sqlite'; import { readFileSync } from 'node:fs';
// the real table in a real SQLite, so the SQL is tested too. `meet` holds every read back until that many are waiting, like two devices saving at once
export function fakeDb() {
  const db = new DatabaseSync(':memory:'); db.exec(readFileSync(new URL('../migrations/0002_saves.sql', import.meta.url), 'utf8'));
  const out = {
    meet: 0, waiting: [], get rows() { return new Map(db.prepare('SELECT * FROM saves').all().map(r => [r.code_hash, r])); },
    put(id, r) { db.prepare('UPDATE saves SET data = ?, updated = ? WHERE code_hash = ?').run(r.data, r.updated, id); },
    prepare(sql) {
      return {
        bind(...a) { this.a = a; return this; },
        async first() {
          const r = db.prepare(sql).get(...this.a) || null;
          if (out.meet) await new Promise(go => { out.waiting.push(go); if (out.waiting.length === out.meet) { out.meet = 0; out.waiting.splice(0).forEach(f => f()); } });
          return r;
        },
        async run() { return { meta: { changes: Number(db.prepare(sql).run(...this.a).changes) } }; },
      };
    },
  };
  return out;
}
