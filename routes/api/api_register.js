const express = require('express')
const bcrypt = require('bcrypt');
const router = express.Router()

module.exports = (db) => {
    const saltRounds = 2;

    router.post('/', (req, res) => {
        const {username, email, password, cpassword} = req.body

        if (!username || !email || !password || !cpassword) {
            res.status(400).json({ error: "Please provide all the fields: username, error, password, cpassword" })
            return
        }

        if (cpassword != password) {
            res.status(400).json({error: "Passwords do not match"});
            return
        }

        let query = "SELECT username FROM users WHERE email = ? OR username = ?"
        db.execute(query, [email, username], async (err, rows) => {
            if (err) {
                return res.status(500).json({ error: "Internal Server Error", description: JSON.stringify(err) })
            }  

            if (rows.length > 0) {
                return res.status(400).json({ error: "User Already Exists" })
            }

            const hashedPassword = await bcrypt.hash(password, saltRounds)

            query = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)"
            db.execute(query, [username, email, hashedPassword], (err, result) => {
                if (err) {
                    return res.status(500).json({ error: err })
                }

                return res.status(201).json({ message: "User createed successfully" })
            })
       })
    })

    return router
}
