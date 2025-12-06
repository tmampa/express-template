import { Request, Response } from 'express';
import { todoService } from '../services/todo.service';
import { CreateTodoSchema, UpdateTodoSchema } from '../schemas/todo.schema';

export class TodoController {
    /**
     * Get all todos
     */
    async getAllTodos(req: Request, res: Response): Promise<void> {
        const todos = await todoService.getAllTodos();
        res.json({
            success: true,
            data: todos,
            count: todos.length
        });
    }

    /**
     * Get a todo by ID
     */
    async getTodoById(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const todo = await todoService.getTodoById(parseInt(id));

        if (!todo) {
            res.status(404).json({
                success: false,
                error: 'Todo not found'
            });
            return;
        }

        res.json({
            success: true,
            data: todo
        });
    }

    /**
     * Create a new todo
     */
    async createTodo(req: Request, res: Response): Promise<void> {
        const { title, completed }: CreateTodoSchema = req.body;

        if (!title || typeof title !== 'string' || title.trim().length === 0) {
            res.status(400).json({
                success: false,
                error: 'Title is required and must be a non-empty string'
            });
            return;
        }

        const todo = await todoService.createTodo({
            title: title.trim(),
            completed
        });

        res.status(201).json({
            success: true,
            data: todo,
            message: 'Todo created successfully'
        });
    }

    /**
     * Update a todo
     */
    async updateTodo(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const updateData: UpdateTodoSchema = req.body;

        if (Object.keys(updateData).length === 0) {
            res.status(400).json({
                success: false,
                error: 'No fields to update'
            });
            return;
        }

        const todo = await todoService.updateTodo(parseInt(id), updateData);

        if (!todo) {
            res.status(404).json({
                success: false,
                error: 'Todo not found'
            });
            return;
        }

        res.json({
            success: true,
            data: todo,
            message: 'Todo updated successfully'
        });
    }

    /**
     * Delete a todo
     */
    async deleteTodo(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const deleted = await todoService.deleteTodo(parseInt(id));

        if (!deleted) {
            res.status(404).json({
                success: false,
                error: 'Todo not found'
            });
            return;
        }

        res.json({
            success: true,
            message: 'Todo deleted successfully'
        });
    }
}

export const todoController = new TodoController();
