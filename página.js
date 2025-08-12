const express = require('express');

const app = express()

app.get('/página', function(req, res) {

    res.send("Bienvenido a Kiwitrace")
})

app.listen(3000) 
