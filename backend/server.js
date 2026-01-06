import dotenv from "dotenv"
dotenv.config({})

import express,{urlencoded} from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import connectDB from "./utils/db.js"
import userRoute from "./routes/user.routes.js"
import postRoute from "./routes/post.route.js"
import messageRoute from "./routes/message.route.js"
import { app,server } from './socket/socket.js'



const PORT = process.env.PORT || 3000


//middlewares
app.use(express.json())
app.use(cookieParser())
app.use(urlencoded({extended:true}))
const corsOptions = {
    origin:"http://localhost:5173",
    credentials:true
}
app.use(cors(corsOptions))


// here are our api
app.use("/api/v1/user",userRoute)
app.use("/api/v1/post",postRoute)
app.use("/api/v1/message",messageRoute)



app.get('/',(req,res)=>{
    return res.status(200).json({
        message:"I am coming from backend",
        success:true
    })
})



server.listen(PORT,()=>{
    connectDB()
    console.log(`Server running at http://localhost:${PORT}`);
})