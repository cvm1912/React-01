import todoRepository from "../repositories/todo.repository.js";

class TodoService {
    async createTodo(data) {
        return await todoRepository.createTodo(data);
    }

    async getAllTodos() {
        return await todoRepository.getAllTodos();
    }

    async getTodoById(id) {
        return await todoRepository.getTodoById(id);
    }

    async updateTodo(id, data) {
        return await todoRepository.updateTodo(id, data);
    }

    async deleteTodo(id) {
        return await todoRepository.deleteTodo(id);
    }
}


export default new TodoService();