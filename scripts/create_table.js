const sqlite3 = require('sqlite3').verbose()
const path = require('path')

const dbFile = path.join(__dirname, '..', 'web_03ta')
const db = new sqlite3.Database(dbFile)

db.serialize(() => {
  db.run('CREATE TABLE IF NOT EXISTS "Nathaly.leao" (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT, preco TEXT, descricao TEXT, categoria TEXT)')
  db.all('SELECT name FROM sqlite_master WHERE type="table" AND name="Nathaly.leao"', (err, rows) => {
    if (err) {
      console.error('error', err)
      process.exit(1)
    }
    console.log(JSON.stringify(rows))
    db.close()
  })
})
