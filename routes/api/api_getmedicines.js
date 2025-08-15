const express = require('express')
const router = express.Router()

module.exports = (db) => {

    router.get('/', async (req, res) => {
        if(!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        var query = req.query.query;
        if (query || query != '') query += '%';
        query = '%'
        db.execute("SELECT * FROM meds WHERE medicine LIKE ?", [query], (err, result) => {
            if (err)
                return res.status(500).json({ error: err })
            
            return res.json({ medicines: result })
        });
    })

    return router
}
