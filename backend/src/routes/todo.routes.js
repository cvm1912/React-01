import { Router } from "express";
import todoController from "../controller/todo.controller.js";

const router = Router();

router.post("/add", todoController.createTodo);
router.get("/list", todoController.getAllTodos);
router.get("/:id", todoController.getTodoById);
router.put("/:id", todoController.updateTodo);
router.delete("/:id", todoController.deleteTodo);

export default router;
