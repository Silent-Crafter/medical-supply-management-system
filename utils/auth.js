const jwt = require('jsonwebtoken')

const verifyToken = (token) => {
    let decodedToken
    try {
        decodedToken = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        console.error(`Invalid Token ${token}`)
        return false
    }

    return decodedToken
}

const getCookieToken = (req) => {
    if (!req.cookies.jwt) return false
    else return req.cookies.jwt
}

const authenticateToken = (req, res, next) => {
    console.log(`YOLO from ${req.url}`)
    let token = getCookieToken(req)
    if (!token) {
        if (!req.headers.authorization || !req.headers.authorization.startsWith('Bearer ')) {
            return next()
        }
        token = req.headers.authorization.split(' ')[1]
    }


    console.log({token})
    let decodedToken = verifyToken(token)
    if (!decodedToken) {
        return res.redirect('/login')
    }

    req.username = decodedToken.username
    req.uid = decodedToken.uid
    return next()
}

function checkUsername(req, res, next) {
    if (!req.username  || !req.uid) {
        return res.redirect('/login')
    }

    return next()
}

module.exports = {
    verifyToken,
    getCookieToken,
    authenticateToken,
    checkUsername
}
