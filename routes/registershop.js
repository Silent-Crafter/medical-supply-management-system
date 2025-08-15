const express = require('express')
const authlib = require('../utils/auth')
const router = express()

router.get('/', authlib.checkUsername, (req, res) => {
    return res.render('registershop')
})

module.exports = router
