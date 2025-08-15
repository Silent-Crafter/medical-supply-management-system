const express = require('express');
const router = express.Router()

router.get('/', async (req, res) => {
    if (!req.username) {
        return res.redirect('/login')
    }

    return res.render('orders');

    // db.execute("SELECT * FROM medicines WHERE uid = ?", [req.uid], (err, data) => {
    //     if (err) {
    //         console.log(err)
    //         return res.status(500).json({ error: err })
    //     }

    //     return res.render('orders', { cols: ['ID', 'Medicine ID', 'Medicine', 'Quantity'], rows: data })
    // })
})

module.exports = router;