
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);

let db;

export const connectDB = async () => {
    try {
        await client.connect();

        db = client.db(process.env.DB_NAME);

        console.log("MongoDB Connected Successfully!");

        return db;
    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

export const getDB = () => {
    if (!db) {
        throw new Error("Database is not connected");
    }

    return db;
};
