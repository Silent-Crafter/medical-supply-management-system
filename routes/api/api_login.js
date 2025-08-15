const express = require('express')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const router = express.Router()

const secret = process.env.JWT_SECRET

module.exports = (db) => {
    router.post('/', async (req, res) => {
        const {username, password} = req.body

        if (!username || !password) {
            res.status(401).json({ error: "username or password is empty" })
            return
        }

        const query = "SELECT * FROM users WHERE username = ?"
        db.execute(query, [username], (err, result) => {
            if (err)
                return res.status(500).json({ error: err })

            if (result.length == 0)
                return res.status(401).json({ error: "Incorrect User or Password" })

            bcrypt.compare(password, result[0].password, (err, same) => {
                if (err) 
                    return res.status(401).json({ error: "Incorrect User or Password" })
                
                if (!same)
                    return res.status(401).json({ error: "Incorrect User or Password" })

                const token = jwt.sign({"username": result[0].username, "uid": result[0].id}, secret)
                res.cookie('jwt', token, {httpOnly: false, maxAge: 3600000})
                return res.json({ token: token, message: "Logged In Successfully" })
            })
        })
    })
    return router
}
