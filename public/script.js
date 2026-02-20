const form = document.getElementById('form')
const nomeEl = document.getElementById('nome')
const precoEl = document.getElementById('preco')
const categoriaEl = document.getElementById('categoria')
const descricaoEl = document.getElementById('descricao')
const listEl = document.getElementById('list')

function fetchProducts() {
  fetch('/products')
    .then(r => r.json())
    .then(data => {
      renderList(data)
    })
}

function renderList(items) {
  listEl.innerHTML = ''
  items.forEach(item => {
    const el = document.createElement('div')
    el.className = 'item'
    const meta = document.createElement('div')
    meta.className = 'meta'
    const title = document.createElement('b')
    title.textContent = item.nome
    const price = document.createElement('span')
    price.textContent = 'Preço: ' + item['preço']
    const category = document.createElement('span')
    category.textContent = 'Categoria: ' + item.categoria
    const desc = document.createElement('span')
    desc.textContent = item['descrição']
    meta.appendChild(title)
    meta.appendChild(price)
    meta.appendChild(category)
    meta.appendChild(desc)
    const controls = document.createElement('div')
    controls.className = 'controls'
    const del = document.createElement('button')
    del.textContent = 'Excluir'
    del.addEventListener('click', () => {
      fetch('/products/' + item.id, { method: 'DELETE' })
        .then(r => r.json())
        .then(() => fetchProducts())
    })
    controls.appendChild(del)
    el.appendChild(meta)
    el.appendChild(controls)
    listEl.appendChild(el)
  })
}

form.addEventListener('submit', e => {
  e.preventDefault()
  const payload = {
    nome: nomeEl.value,
    'preço': precoEl.value,
    'descrição': descricaoEl.value,
    categoria: categoriaEl.value
  }
  fetch('/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
    .then(r => r.json())
    .then(() => {
      nomeEl.value = ''
      precoEl.value = ''
      descricaoEl.value = ''
      categoriaEl.value = ''
      fetchProducts()
    })
})

fetchProducts()
