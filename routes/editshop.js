const express = require('express');
const authlib = require('../utils/auth');
const router = express();

router.get('/', authlib.authenticateToken, authlib.checkUsername, async (req, res) => {
    if (!req.query.shop)
        return res.render('editshop');

    return res.render('editshop')
});

module.exports = router;
