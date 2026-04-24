const http = require("http")
const {readFile} = require("./system/system")

const app = http.createServer((req, res) => {
///////// Car 
  if(req.method === "GET" && req.url === "/cars"){
    const cars = readFile("car.json")
    
    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(cars))
  }

//////// Book 
  else if(req.method === "GET" && req.url === "/books"){
    const books = readFile("book.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(books))
  }

//////// Animal 
  else if(req.method === "GET" && req.url === "/animal"){
    const animal = readFile("animal.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(animal))
  }


//////////  Fruits  
  else if(req.method === "GET" && req.url === "/fruits"){
    const fruits = readFile("fruit.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(fruits))
  }

})

app.listen(3000, () => {
  console.log("fayl ishladi");
})