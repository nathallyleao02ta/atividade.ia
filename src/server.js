const express = require('express')
const cors = require('cors')
const sqlite3 = require('sqlite3').verbose()
const path = require('path')

const dbFile = path.join(__dirname, '..', 'web_03ta')
const db = new sqlite3.Database(dbFile)

db.serialize(() => {
  db.run('CREATE TABLE IF NOT EXISTS "Nathaly.leao" (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT, preco TEXT, descricao TEXT, categoria TEXT)')
})

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, '..', 'public')))

app.post('/products', (req, res) => {
  const nome = req.body.nome || req.body.name
  const preco = req.body.preco || req.body['preço'] || req.body.price
  const descricao = req.body.descricao || req.body['descrição'] || req.body.description
  const categoria = req.body.categoria || req.body.category
  db.run('INSERT INTO "Nathaly.leao" (nome, preco, descricao, categoria) VALUES (?,?,?,?)', [nome, preco, descricao, categoria], function(err) {
    if (err) {
      res.status(500).json({ error: 'db error' })
      return
    }
    res.json({ id: this.lastID })
  })
})

app.get('/products', (req, res) => {
  db.all('SELECT id, nome, preco, descricao, categoria FROM "Nathaly.leao"', (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'db error' })
      return
    }
    res.json(rows)
  })
})

app.delete('/products/:id', (req, res) => {
  const id = req.params.id
  db.run('DELETE FROM "Nathaly.leao" WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: 'db error' })
      return
    }
    res.json({ deleted: this.changes })
  })
})

app.listen(3000, () => {
  console.log('server running on port 3000')
})
