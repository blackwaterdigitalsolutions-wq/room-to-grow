import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

// Run the real migration and SQL, not a mock of the upsert. The optional barrier
// lets two requests reach the mutation before either executes its statement.
export function sqliteDb() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../../migrations/0002_saves.sql', import.meta.url), 'utf8'));
  return {
    db, beforeRun: null,
    prepare(sql) {
      const owner = this, stmt = db.prepare(sql);
      return {
        bind(...a) { this.a = a; return this; },
        async first() { return stmt.get(...this.a) ?? null; },
        async run() {
          if (owner.beforeRun) await owner.beforeRun(sql);
          return { meta: { changes: Number(stmt.run(...this.a).changes) } };
        },
      };
    },
  };
}
