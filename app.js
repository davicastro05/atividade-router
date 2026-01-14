const express = require('express')
const app = express()

app.use((req, res, next) => {
  console.log(`Acesso: ${req.method} ${req.url}`)
  next()
})

const indexRouter = require('./routes/index')
const usersRouter = require('./routes/users')
const authRouter = require('./routes/auth')
const dataRouter = require('./routes/data')

app.use('/', indexRouter)
app.use('/users', usersRouter)
app.use('/', authRouter)
app.use('/data', dataRouter)

app.use((req, res) => {
  res.status(404).send('404 - Página não encontrada<br><a href="/">Voltar ao início</a>')
})

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})
