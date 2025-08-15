const express = require('express')
const router = express.Router()

module.exports = (db) => {

    router.get('/', async (req, res) => {
        if(!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        var query = req.query.query;

        query += '%'
        db.execute("SELECT * FROM prods WHERE product LIKE ?", [query], (err, result) => {
            if (err)
                return res.status(500).json({ error: err })
            
            return res.json({ products: result })
        })
    })

    router.put('/', (req, res) => {
        if (!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        const { productName } = req.body;
        db.execute('INSERT INTO prods (product) VALUES (?)', [productName], (err, rows) => {
            if (err) return res.sendStatus(500)

            return res.json({ messsage: "Inserted Successfully" })
        })
    })

    router.delete('/:id', (req, res) => {
        if (!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        db.execute('DELETE FROM prods WHERE sno = ?', [req.params.id], (err, rows) => {
            if (err) return res.sendStatus(500)

            return res.json({ messsage: "Deleted Successfully" })
        })
    })

    return router
}
