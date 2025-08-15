const express = require('express');
const router = express.Router()

router.get('/', (req, res) => {
    if (req.username) {
        return res.redirect('/dashboard')
    }
    res.render('login')
})

module.exports = router
