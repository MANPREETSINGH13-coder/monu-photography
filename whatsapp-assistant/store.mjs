// Durable local store for a single hosted worker. Use a persistent volume.
import {DatabaseSync} from 'node:sqlite';

export function openStore(filename) {
  if (!filename) throw new Error('A persistent database filename is required.');
  const db=new DatabaseSync(filename);
  db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS conversations (customer TEXT PRIMARY KEY, record TEXT NOT NULL)');
  const read=db.prepare('SELECT record FROM conversations WHERE customer=?');
  const write=db.prepare('INSERT INTO conversations(customer,record) VALUES(?,?) ON CONFLICT(customer) DO UPDATE SET record=excluded.record');
  const all=db.prepare('SELECT customer,record FROM conversations');
  return {
    async transact(customer, fn) {
      db.exec('BEGIN IMMEDIATE');
      try {
        const row=read.get(customer);
        const record=row ? JSON.parse(row.record) : {state:null,processed:[],outbox:[],leads:[],handoffs:[]};
        const result=fn(record);
        if (result?.then) throw new Error('Store transactions must be synchronous.');
        write.run(customer,JSON.stringify(record));
        db.exec('COMMIT');
        return result;
      } catch (error) { db.exec('ROLLBACK'); throw error; }
    },
    records() { return all.all().map(r=>({customer:r.customer,...JSON.parse(r.record)})); },
    close() { db.close(); }
  };
}
