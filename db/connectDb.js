import mongoose from "mongoose";

const connectDb = async () => {
    if (mongoose.connections[0].readyState) {
        return;
    }
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);

    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        process.exit(1);
    }
}

  export default connectDb;