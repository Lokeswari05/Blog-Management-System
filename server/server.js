import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import dns from "node:dns";
import path from "node:path";
import db from "./config/db.js";
import blogRouter from "./routes/blogRoutes.js";

dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);
const app = express();
const PORT = process.env.PORT;

//middleware
app.use(cors());
app.use(express.json());

//routes
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Blog Management System is running.."
    });
});

app.use("/api/blog", blogRouter);
// Serve uploaded images
app.use(
    "/uploads",
    express.static(path.resolve("uploads"))
);


// app.listen(PORT, ()=> {
//     console.log(`server is running on PORT ${PORT}`);
//     console.log(`https://localhost:${PORT}`)
// });

const startServer = async() => {
    try{
        const connectDB = await db.getConnection();
         
        console.log("MySQL DB connected successfully");
        connectDB.release();

        app.listen(PORT, ()=> {
            console.log(`server is running on PORT ${PORT}`);
            console.log(`http://localhost:${PORT}`);
        });
    }catch(error){
        console.error("Database Connection failed.", error.message);
        process.exit(1);
    }
};
startServer();