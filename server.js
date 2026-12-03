const  express = require('express'); 
const path = require('path');  
const app = express();
app.get("/mypage", (req,res) =>{
    res.send(`<h2> hello my name is muxidin </h2>`);

});
app.get("/page2", (req,res) =>{
    res.sendFile(path.join(__dirname, "/index.html"));

}); 
app.get("/process", (req,res) =>{
    const Name = req.query.txt1;
    const Tell = req.query.txt2;
    
    res.send(`
        <h2>Hello my name is ${Name}</h2>
        <p>I will call you at ${Tell}</p>
    `);
})
app.listen(5000);
