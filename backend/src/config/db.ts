import mongoose from "mongoose"

const connectDB = async () => {
    const MONGODB_URI = process.env.MONGODB_URI as string
    
    await mongoose.connect(MONGODB_URI)
    console.log('Database Connected');
}

export default connectDB