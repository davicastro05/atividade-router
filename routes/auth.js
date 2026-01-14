const express = require('express')
const router = express.Router()

router.get('/signin', (req, res) => {
  res.send('Signin<br>Use /users/seuNome para entrar')
})

router.get('/signup', (req, res) => {
  res.send('Signup')
})

module.exports = router
