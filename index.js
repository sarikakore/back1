const express=require('express')
const colors=require('colors')
const connectDB=require('./config/db')
const cors=require('cors')
const dotenv=require('dotenv')
const authRoutes=require("./routes/authRoutes")
const categoryRoutes=require("./routes/categoryRoutes")
const productRoutes=require("./routes/productRoutes")
const app=express()

app.use(cors())
app.use(express.json())
app.use("/auth",authRoutes)
app.use("/category",categoryRoutes)
app.use("/product",productRoutes)

dotenv.config()
connectDB()

app.listen(process.env.PORT,()=>{
    console.log(`Server successfully running on ${process.env.PORT}`.bgGreen)
})


