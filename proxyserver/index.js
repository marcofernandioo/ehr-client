// This is the file of our reverse proxy server.
// Where it is used to bypass the Wialon API CORS restrictions 
// and serve our static HTML CSS files and images.

const express = require('express');
const app = express();
process.on('uncaughtException', function (err) {
    console.log(err);
});

const { createProxyMiddleware } = require('http-proxy-middleware');
const axios = require('axios');
const cors = require('cors');
const CircularJSON = require('circular-json');

app.use(express.static(__dirname));
app.use(express.json())
app.use(cors());

app.use('/apis', createProxyMiddleware({ target: 'http://localhost:8001', changeOrigin: true }));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})

// Not used
app.get('/login', (req, res) => {
    axios.get(`
        https://hst-api.wialon.com/wialon/ajax.html?svc=token/login&params={"token":"ff9282894325f1a14f50c669d90b4d94B3B827535837E314D93DA8EA7F61AE310D571874"}
    `)
        .then((data) => {
            res.header('Content-Type', 'application/json')
            res.json({ status: "ok", msg: data })
        })
        .catch((err) => {
            res.json({ status: "err", msg: err })
        })
})

// Get the current coordinates of each Unit at one point in time.
app.get('/coordinate/:id/:sid', async (req, res) => {
    const id = req.params.id;
    const sid = req.params.sid;
    axios.get(`
        https://hst-api.wialon.com/wialon/ajax.html?svc=core/search_item&params={"id":${id},"flags":1025}&sid=${sid}
    `)
        .then((data) => {
            res.header('Content-Type', 'application/json')
            res.json({ status: "ok", msg: CircularJSON.stringify(data) })
        })
        .catch((err) => {
            res.json({ status: "err", err })
        })
})

// Get SID. Used to get Unit coordinate.
app.get('/sid', async (req, res) => {
    const token = "ff9282894325f1a14f50c669d90b4d94B3B827535837E314D93DA8EA7F61AE310D571874";
    axios.get(`https://hst-api.wialon.com/wialon/ajax.html?svc=token/login&params={"token":"${token}"}`)
        .then((data) => {
            res.header('Content-Type', 'application/json')
            res.json({ status: "ok", msg: JSON.parse(CircularJSON.stringify(data.data)) })
        })
        .catch((err) => {
            res.header('Content-Type', 'application/json')
            res.json({ status: "err", msg: err.message })
        })
})

// Only used for testing.
app.get('/api/test', (req, res) => {
    axios.get("https://jsonplaceholder.typicode.com/users")
        .then((data) => {
            res.header('Content-Type', 'application/json')
            res.json({
                status: "ok",
                msg: JSON.parse(CircularJSON.stringify(data.data))
            })
        })
        .catch(error => {
            res.send({ status: "err", msg: error })
        })
})


app.listen(8001, () => {
    console.log("App running 8001")
})