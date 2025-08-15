const express = require('express');
const router = express.Router()

router.get('/', async (req, res) => {
    if (req.cookies.jwt) res.clearCookie('jwt')
    res.redirect('/login')
})

module.exports = router
