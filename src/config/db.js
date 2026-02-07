import mongoose from "mongoose"
export const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI) 
        console.log('dataBase connected successfully')
    } catch (error) {
        console.error('dataBase connected faild',error)
    }
}
