import todoModel from "../models/todo.model.js";

class TodoRepository {
    async createTodo(data) {
        return await todoModel.create(data);
    }

    async getAllTodos() {
        return await todoModel.find();
    }

    async getTodoById(id) {
        return await todoModel.findById(id);
    }

    async updateTodo(id, data) {
        return await todoModel.findByIdAndUpdate(id, data, { new: true });
    }

    async deleteTodo(id) {
        return await todoModel.findByIdAndDelete(id);
    }
}

export default new TodoRepository();
