const express = require('express');
const router = express.Router();

router.get('/',  (req, res) => {
    if (!req.username || !req.uid) {
        return res.redirect('/login');
    }

    return res.render('ordermedicine');
});

module.exports = router;
