const express = require('express')
const router = express.Router()

router.post('/', (req, res) => {
  res.send('Rota POST /data')
})

module.exports = router
