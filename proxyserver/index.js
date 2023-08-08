const express = require('express');
const app = express();
process.on('uncaughtException', function (err) {
    console.log(err);
});

const { createProxyMiddleware } = require('http-proxy-middleware');
// const fetch = require('node-fetch');
const axios = require('axios');
const cors = require('cors');
const CircularJSON = require('circular-json');

app.use(express.json())
app.use(cors());

app.use('/apis', createProxyMiddleware({ target: 'http://localhost:8888', changeOrigin: true }));

app.get("/", (req, res) => {
    res.json({ status: "ok", data: "test" })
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


// Get SID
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


app.listen(8888, () => {
    console.log("App running 8000")
})