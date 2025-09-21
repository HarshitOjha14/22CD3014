const express = require("express");
const app = express();



const database = require("./config/database")



const dotenv = require("dotenv");

dotenv.config();

const PORT = process.env.PORT || 4000;


database.connect();


 const urlRoutes = require("./routes/Url")

 app.use("/api/v1/url",urlRoutes);


app.get('/',(req,res)=>{
       return res.json({
        success:true,
        messgae:"hello welcome to url shortner backend"
       })
})





app.listen(PORT, () => {
	console.log(`App is running at ${PORT}`)
});

