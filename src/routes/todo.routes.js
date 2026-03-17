import { Router } from "express"
import {
  getUserTodos,
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
} from "../controllers/todo.controller.js"

const router = Router()

router.get("/", getAllTodos)
router.get("/todos/:id", getTodoById)
router.post("/user/:userId", createTodo)
router.put("/update/:id", updateTodo)
router.delete("/delete/:id", deleteTodo)

export default router