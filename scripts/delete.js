const sqlite3 = require('sqlite3').verbose()
const path = require('path')

const id = process.argv[2]
if (!id) {
  console.error('provide id')
  process.exit(1)
}

const dbFile = path.join(__dirname, '..', 'web_03ta')
const db = new sqlite3.Database(dbFile)

db.run('DELETE FROM "Nathaly.leao" WHERE id = ?', [id], function(err) {
  if (err) {
    console.error('delete error', err)
    db.close()
    process.exit(1)
  }
  console.log(JSON.stringify({ deleted: this.changes }))
  db.close()
})
