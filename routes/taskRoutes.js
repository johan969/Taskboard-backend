import express from "express";
import { createTask, getAllTasks } from "../db/tasks.js";

const router = express.Router();

router












router.get("/", (request, response) => {
    response.json(getAllTasks());
});
router.post("/", (request, response) => {
    const task = createTask(request.body);

    response.status(201).json(task);
});

export default router;