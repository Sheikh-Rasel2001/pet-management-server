const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000 ;

app.use(cors());
app.use(express.json());

app.get ('/', (req, res) => {
    res.send("Hello Sheikh Rasel");
});

const pets = [
    {id : 1, name : "Pussy Cat", region : "USA", },
    {id : 2, name : "Alex Dog", region : "Canada"},
    {id : 3, name : "Kaka-Tua", region: "England"}
]

app.get('/pets', (req, res) => {
    res.send(pets)
});

app.post('/pets', (req, res) => {
    const newPets = req.body
    newPets.id = pets.length + 1;
    pets.push(newPets)
    res.send(newPets)
})


app.listen(port, () => {
    console.log(`Example listening port on ${port}`);
})