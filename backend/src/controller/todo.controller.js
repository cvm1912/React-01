import todoService from "../services/todo.service.js";

class TodoController {

    async createTodo(req, res) {
        try {
            const todo = await todoService.createTodo(req.body);
            res.status(201).json({
                success: true,
                message: "Todo created successfully",
                data: todo,
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }

    async getAllTodos(req, res) {
        try {
            const todos = await todoService.getAllTodos();
            res.status(200).json({
                success: true,
                data: todos,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }

    async getTodoById(req, res) {
        try {
            const todo = await todoService.getTodoById(req.params.id);
            res.status(200).json({
                success: true,
                data: todo,
            });
        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message,
            });
        }
    }

    async updateTodo(req, res) {
        try {
            const todo = await todoService.updateTodo(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: "Todo updated successfully",
                data: todo,
            });
        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message,
            });
        }
    }

    async deleteTodo(req, res) {
        try {
            await todoService.deleteTodo(req.params.id);
            res.status(200).json({
                success: true,
                message: "Todo deleted successfully",
            });
        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message,
            });
        }
    }
}

export default new TodoController();
