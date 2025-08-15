const express = require('express');
const router = express.Router()

async function getMedicines(data) {
    await fetch('http://127.0.0.1:3000/api/medicines', {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${req.cookies.jwt}`
        }
    })
    .then((response) => (response.json()))
    .then((result) => { data = result })
}

router.get('/', async (req, res) => {
    if (!req.username) {
        return res.redirect('/login')
    }

    return res.render('searchmd')
})

module.exports = router
