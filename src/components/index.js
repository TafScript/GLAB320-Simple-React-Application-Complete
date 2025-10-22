const express = require("express");
const app = express();
const port = 3000;




app.listen(port, () => {
    console.log(`Server listening to port: ${port}.`)

})

app.get("/tip/:total/:tipPercentage", (req, res) => {
    res.send((`The tip is: $${((req.params.tipPercentage) / 100) * req.params.total}`))
});

// variable
const arr = ["It is certain", "It is decidedly so", 
    "Without a doubt", "Yes definitely","You may rely on it", 
    "As I see it yes", "Most likely", "Outlook good","Yes", "Signs point to yes", 
    "Reply hazy try again", "Ask again later","Better not tell you now", 
    "Cannot predict now", "Concentrate and ask again","Don't count on it", "My reply is no", 
    "My sources say no","Outlook not so good", "Very doubtful"]
let ranChoice = Math.floor(Math.random() * arr.length);

console.log(arr[ranChoice]);

app.get("/magic/:question", (req, res) => {
    res.send(`Your question: ${req.params.question}, Your response: <h1>${arr[ranChoice]}</h1>`);
});

let numOfBottles = 10;

app.get("/", (req, res) => {

    if (numOfBottles <= 0) {
        res.send(`<a href="/">redirct to homepage</a>`)
        numOfBottles = 1;
    } else {
        res.send(`${numOfBottles} bottles of beer on the wall <a href="/${--numOfBottles}/">take one down, pass it around</a>`)
    }


});

app.get("/:number_of_bottles", (req, res) => {
    let num_bottles = req.params.number_of_bottles
   
    if (num_bottles <= 0) {
        res.send(`<a href="/">redirct to homepage</a>`)
    } else {
        res.send(`${req.params.number_of_bottles} bottles of beer on the wall<a href="/${--num_bottles}/">take one down, pass it around</a>`)
    }
});


