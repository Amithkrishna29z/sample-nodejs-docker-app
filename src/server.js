const express = require('express');
const app = express();

app.get('/', (req,res)=> {
    res.send("Welcom to my awesome app!");
});

app.listen(3000, function() {
    console.log("Server is running on port 3000");
});