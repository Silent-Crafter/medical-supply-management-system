const express = require('express');
const router = express.Router()

module.exports = (db) => {
    router.get('/', async (req, res) => {
        if(!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        db.execute("SELECT mid, medicine, amount FROM orders JOIN meds ON meds.sno = orders.mid WHERE uid = ?", [req.uid], (err, data) => {
            if (err) {
                console.log(err)
                return res.status(500).json({ error: err })
            }
            return res.json({rows: data})
        })
    });

    router.post('/', async (req, res) => {
        if (!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        const {quantity, mid} = req.body;

        db.execute("INSERT INTO orders (amount, mid, uid) VALUES (?, ?, ?)", [quantity, mid, req.uid], (err, rows) => {
            if (err) return res.status(500).json({error: err});
            return res.json({message: "Order placed successfully"});
        })
    });

    return router;
}
