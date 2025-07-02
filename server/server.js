import expres from "express"
import "dotenv/config"
import cors from "cors"
import connectDB from "./configs/db.js"
import { clerkMiddleware } from '@clerk/express'

connectDB()



 const app=expres()
 app.use(cors())

//  middleware
app.use(expres.json())
app.use(clerkMiddleware())

app.use('/api/clerk',clerkWebhooks);

 app.get('/',(req,res)=>res.send('Api is working properly'))

 const PORT=process.env.PORT||3000;

 app.listen(PORT,()=>console.log(`server running port ${PORT}`))

