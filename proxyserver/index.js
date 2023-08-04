const express = require('express');
const app = express();
// const fetch = require('node-fetch');
const axios = require('axios');
const cors = require('cors');
const CircularJSON = require('circular-json');

app.use(express.json())
app.use(cors());

app.get("/", (req,res) => {
    res.json({status: "ok", data: "test"})
})

app.get('/coordinate/:id/:sid', async (req,res) => {
    const id = req.params.id;
    const sid = req.params.sid;
    axios.get(`
        https://hst-api.wialon.com/wialon/ajax.html?svc=core/search_item&params={"id":${id},"flags":1025}&sid=${sid}
    `)
    .then((data) => {
        // res.header('Content-Type', 'application/json')
        res.json({status: "ok", msg: CircularJSON.stringify(data)})
    })
    .catch((err) => {
        res.json({status: "err", err})
    })
})


// `https://hst-api.wialon.com/wialon/ajax.html?svc=token/login&params={"token":"ff9282894325f1a14f50c669d90b4d94D4C9880B636D3C7168A12137B3E5665AB34C4A08"}`
app.get('/token/:token', (req,res) => {
    const token = req.params.token;

    axios.get(`https://hst-api.wialon.com/wialon/ajax.html?svc=token/login&params={"token":"${token}"`)
    .then((data) => {
        res.header('Content-Type', 'application/json')
        res.json({status: "ok", msg: CircularJSON.stringify(data)})
    })
    .catch((err) => {
        console.log("ERR: ")
        console.log(err);
        res.header('Content-Type', 'application/json')
        res.json({status: "err", msg: err})
    })
})

app.get('/test', (req,res) =>{
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((d) => { res.send({status: "ok", msg: d})})
    .catch(er => {
        res.send({status: "err", msg: er})
    })
})

app.listen(8888, () => {
    console.log("App running 8888")
})