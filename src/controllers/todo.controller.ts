import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const todoControllers = {
  getTodos: async (_: Request, res: Response) => {
    try {
      const todos = await prisma.todo.findMany();
      res.status(200).json({ Success: true, todos: todos });
    } catch (error) {
      console.error("Internal server error while fetching todos", error);
      res
        .status(500)
        .json({ Msg: "Internal server error while fetching todos" });
    }
  },
  getTodo: async (req: Request, res: Response) => {
    try {
      const { todoId } = req.params;
      if (!todoId)
        return res
          .status(400)
          .json({ Success: false, Msg: "TodoId is required" });
      const todo = await prisma.todo.findUnique({ where: { id: todoId } });
      res.status(200).json({ Success: true, todo: todo });
    } catch (error) {
      console.error("Internal server error while fetching a todo", error);
      res
        .status(500)
        .json({ Msg: "Internal server error while fetching a todo" });
    }
  },
  createTodo: async (req: Request, res: Response) => {
    try {
      const { title, description, status } = req.body;
      if (!title)
        return res
          .status(400)
          .json({ Success: false, Msg: "Title is required" });
      const todo = await prisma.todo.create({
        data: {
          title,
          description,
          status,
        },
      });
      res
        .status(201)
        .json({ Success: true, Msg: "Todo created successfully", todo: todo });
    } catch (error) {
      console.error("Internal server error while creating a todo", error);
      res
        .status(500)
        .json({ Msg: "Internal server error while creating a todo" });
    }
  },
  updateTodo: async (req: Request, res: Response) => {
    try {
      const { todoId } = req.params;
      const { title, description, status } = req.body;
      if (!todoId)
        return res
          .status(400)
          .json({ Success: false, Msg: "TodoId is required" });
      const todo = await prisma.todo.update({
        where: { id: todoId },
        data: {
          title,
          description,
          status,
        },
      });
      res
        .status(200)
        .json({ Success: true, Msg: "Todo updated successfully", todo: todo });
    } catch (error) {
      console.error("Internal server error while updating a todo", error);
      res
        .status(500)
        .json({ Msg: "Internal server error while updating a todo" });
    }
  },
  deleteTodo: async (req: Request, res: Response) => {
    try {
      const { todoId } = req.params;
      if (!todoId)
        return res
          .status(400)
          .json({ Success: false, Msg: "TodoId is required" });
      const todo = await prisma.todo.delete({ where: { id: todoId } });
      res
        .status(200)
        .json({ Success: true, Msg: "Todo deleted successfully", todo: todo });
    } catch (error) {
      console.error("Internal server error while deleting a todo", error);
      res
        .status(500)
        .json({ Msg: "Internal server error while deleting a todo" });
    }
  },
};
