import { Router } from "express";
import { todoControllers } from "../controllers/todo.controller";

export const todoRoutes = Router();

//get all todos
todoRoutes.get("/", todoControllers.getTodos);
//get a todo
todoRoutes.get("/:todoId", todoControllers.getTodo);
//create a todo
todoRoutes.post("/", todoControllers.createTodo);
//get all todos
todoRoutes.put("/:todoId", todoControllers.updateTodo);
//get all todos
todoRoutes.delete("/:todoId", todoControllers.deleteTodo);
