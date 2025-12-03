let mongoose=require('mongoose')
const colors=require('colors')
const connectDB=async ()=>{
    try
    {
        let conn=await mongoose.connect(process.env.MONGO_URL)
        console.log(`Successfully connected to ${conn.connection.host}`.bgMagenta.green)
    }catch(error)
    {
        console.log("Error while connecting to the server".red)
    }
}

module.exports=connectDB