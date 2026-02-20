const sqlite3 = require('sqlite3').verbose()
const path = require('path')

const dbFile = path.join(__dirname, '..', 'web_03ta')
const db = new sqlite3.Database(dbFile)

const input = process.argv[2]
let payload
if (input) {
  try {
    payload = JSON.parse(input)
  } catch (e) {
    console.error('invalid json')
    process.exit(1)
  }
} else {
  payload = { nome: 'Produto CLI', preco: '19.90', descricao: 'teste via cli', categoria: 'CLI' }
}

db.run('INSERT INTO "Nathaly.leao" (nome, preco, descricao, categoria) VALUES (?,?,?,?)', [payload.nome, payload.preco, payload.descricao, payload.categoria], function(err) {
  if (err) {
    console.error('insert error', err)
    db.close()
    process.exit(1)
  }
  console.log(JSON.stringify({ id: this.lastID }))
  db.close()
})
