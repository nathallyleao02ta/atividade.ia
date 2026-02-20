const sqlite3 = require('sqlite3').verbose()
const path = require('path')

const dbFile = path.join(__dirname, '..', 'web_03ta')
const db = new sqlite3.Database(dbFile)

db.all('SELECT id, nome, preco, descricao, categoria FROM "Nathaly.leao"', (err, rows) => {
  if (err) {
    console.error('select error', err)
    db.close()
    process.exit(1)
  }
  console.log(JSON.stringify(rows))
  db.close()
})
