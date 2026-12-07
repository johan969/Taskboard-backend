import express from "express";
import cors from "cors"
import router from "../routes/taskRoutes.js"

const app = express();
const port = 3001;

app.use(
    cors({
         origin: "http://localhost:5173",
    })
);

app.use(express.json())
app.use("/api/tasks", router)

app.listen(port, () => {
    console.log(`Servern körs på http://localhost:${port}`);
})