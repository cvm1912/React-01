import { Router } from "express";
import todoRouter from "./todo.routes.js";

const v1Router = Router();

v1Router.use("/todos", todoRouter);

export default v1Router;
