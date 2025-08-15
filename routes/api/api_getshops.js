const express = require('express');
const router = express.Router();

module.exports = (db) => {
    router.get('/', async (req, res) => {
        if(!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        db.execute("SELECT * FROM shops WHERE uid = ?", [req.uid], (err, result) => {
            if (err)
                return res.status(500).json({ error: err })
            
            return res.json({ shops: result })
        });
    });

    router.get('/:id', async (req, res) => {
        if(!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        var shopid = parseInt(req.params.id);
        if (!shopid)
            return res.json({error: "Invalid Shop Id"});

        db.execute("SELECT * FROM shops WHERE shopid = ? AND uid = ?", [shopid, req.uid], (err, rows) => {
            if (err)
                return res.status(500).json({ error: "Internal server error", description: err });

            if (rows.length == 0)
                return res.status(400).json({ error: "Userid and Shop Mismatch" });

            if (rows.length > 1)
                return res.status(400).json({ error: "Bad Request" });

            return res.json({ data: rows[0] });
        });
    });

    router.post('/', async (req, res) => {
        if(!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt')
            return res.status(400).json({ error: "Invalid or no token provided" })
        }

        const {shopowner, shopname, address, phone} = req.body;

        db.execute('INSERT INTO shops (uid, shopowner, shopname, phoneno, address) VALUES (?, ?, ?, ?, ?)', 
            [req.uid, shopowner, shopname, phone, address], (err, result) => {
                if (err) {
                    console.log(err)
                    return res.status(400).json({ error: "An error occured. Please check if all the details are correct and they don't already exist" })
                }
                
                res.status(200).json({ message: "Registered Successfully" });
            });
    });

    router.put('/', async (req, res) => {
        if (!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt');
            return res.status(400).json({ error: "Invalid or no token provided" });
        }

        const {shopid, shopowner, shopname, address, phone} = req.body;
        db.execute("UPDATE shops SET shopowner = ?, shopname = ?, phoneno = ?, address = ? WHERE shopid = ? AND uid = ?", [shopowner, shopname, phone, address, shopid, req.uid ], (err, result) => {
                if (err) {
                    console.log(err);
                    return res.status(400).json({ error: "An error occured. Please check if all the details are correct and they don't already exist" })
                }
                
                res.status(200).json({ message: "Updated Successfully" });
            });
    });

    router.delete('/', async (req, res) => {
        if (!req.username || !req.uid) {
            if (req.cookies.jwt) res.clearCookie('jwt');
            return res.status(400).json({ error: "Invalid or no token provided" });
        }

        const { shopid } = req.body;
        db.execute("DELETE FROM shops WHERE shopid = ? AND uid = ?", [shopid, req.uid ], (err, result) => {
                if (err) {
                    console.log(err);
                    return res.status(400).json({ error: "An error occured. Please check if all the details are correct and they don't already exist" })
                }
                
                res.status(200).json({ message: "Deleted Successfully" });
            });
    });

    return router;
}
