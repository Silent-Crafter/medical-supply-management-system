const express = require('express');
const jwt = require('jsonwebtoken')
const authlib = require('../utils/auth')
const router = express.Router()

router.get('/', authlib.checkUsername, async (req, res) => {
    let data
    await fetch('http://127.0.0.1:3000/api/shops', {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${req.cookies.jwt}`
        }
    })
    .then((response) => (response.json()))
    .then((result) => { data = result })
    console.log(data.shops)

    const username = req.username
    res.render('dashboard', { username: username, cols: ['uid', 'shopname', 'shopowner', 'phoneno', 'address'], rows: data.shops })
})

module.exports = router
