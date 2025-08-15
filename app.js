const express = require('express')
const path = require('path');
const cookieParser = require('cookie-parser')
const db = require('./utils/db')
const authlib = require('./utils/auth')
const cors = require('cors')

const app = express()

const port = 3000
const hostname = '127.0.0.1'

const loginRouter = require('./routes/login');
const registerRouter = require('./routes/register');
const logoutRouter = require('./routes/logout');
const dashboardRouter = require('./routes/dashboard');
const ordersRouter = require('./routes/orders');
const searchRouter = require('./routes/search');
const registerShopRouter = require('./routes/registershop');
const editShopRouter = require('./routes/editshop');
const orderMedicineRouter = require('./routes/ordermeds');

app.set('views', './views')
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())
app.use(cors())

app.use(authlib.authenticateToken)

app.use('/static', express.static(path.join(__dirname, 'static')))

app.get('/', (req, res) => {
    res.render('index');
})

app.use('/login', loginRouter);
app.use('/register', registerRouter);
app.use('/logout', logoutRouter);
app.use('/dashboard', dashboardRouter);
app.use('/vieworders', ordersRouter);
app.use('/searchmd', searchRouter);
app.use('/registershop', registerShopRouter);
app.use('/editshop', editShopRouter);
app.use('/ordermd', orderMedicineRouter);

// API ROUTES
const loginApi = require('./routes/api/api_login')(db)
const registerApi = require('./routes/api/api_register')(db)
const ordersApi = require('./routes/api/api_getorders')(db)
const shopsApi = require('./routes/api/api_getshops')(db)
const medicinesApi = require('./routes/api/api_getmedicines')(db)
const productsApi = require('./routes/api/api_getproducts')(db)

app.use('/api/login', loginApi)
app.use('/api/register', registerApi)
app.use('/api/orders', ordersApi)
app.use('/api/shops', shopsApi)
app.use('/api/medicines', medicinesApi)
app.use('/api/products', productsApi)


app.listen(port, hostname, () => console.log(`NodeJS Server Running. Visit http://localhost:${port}/`))

process.on('SIGINT', () => {
    db.end((err) => {
        console.log("closing connection")
        console.log(err)
    })
    db.destroy()
    process.exit(0)
})


