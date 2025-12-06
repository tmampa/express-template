import { prisma } from '../lib/prisma';
import { CreateTodoSchema, UpdateTodoSchema, TodoResponse } from '../schemas/todo.schema';

export class TodoService {
    /**
     * Get all todos
     */
    async getAllTodos(): Promise<TodoResponse[]> {
        return prisma.todo.findMany({
            orderBy: { createdAt: 'desc' }
        });
    }

    /**
     * Get a todo by ID
     */
    async getTodoById(id: number): Promise<TodoResponse | null> {
        return prisma.todo.findUnique({
            where: { id }
        });
    }

    /**
     * Create a new todo
     */
    async createTodo(data: CreateTodoSchema): Promise<TodoResponse> {
        return prisma.todo.create({
            data: {
                title: data.title,
                completed: data.completed ?? false
            }
        });
    }

    /**
     * Update a todo
     */
    async updateTodo(id: number, data: UpdateTodoSchema): Promise<TodoResponse | null> {
        const todo = await prisma.todo.findUnique({ where: { id } });

        if (!todo) {
            return null;
        }

        return prisma.todo.update({
            where: { id },
            data
        });
    }

    /**
     * Delete a todo
     */
    async deleteTodo(id: number): Promise<boolean> {
        const todo = await prisma.todo.findUnique({ where: { id } });

        if (!todo) {
            return false;
        }

        await prisma.todo.delete({
            where: { id }
        });

        return true;
    }
}

export const todoService = new TodoService();
