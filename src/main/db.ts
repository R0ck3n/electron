import { app } from 'electron'
import { join } from 'path'
import Database from 'better-sqlite3'
import { createSalt, hashPassword } from './password'

let db: Database.Database

export function initDb(): void {
  const file = join(app.getPath('userData'), 'hello-admin.db')
  console.log('Base :', file)

  db = new Database(file)

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        salt	TEXT	NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `)
  const row = db.prepare<[], { total: number }>('SELECT COUNT(*) AS total FROM users').get()

  if (row?.total === 0) {
    const salt = createSalt()
    const hash = hashPassword('admin', salt)
    db.prepare('INSERT INTO users (username, password_hash, salt) VALUES (?, ?, ?)').run(
      'admin',
      hash,
      salt
    )
  }
}
