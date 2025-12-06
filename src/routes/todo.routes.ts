import { Router } from 'express';
import { todoController } from '../controllers/todo.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = Router();

/**
 * GET /todos
 * Get all todos
 */
router.get('/', asyncHandler((req, res) => todoController.getAllTodos(req, res)));

/**
 * GET /todos/:id
 * Get a todo by ID
 */
router.get('/:id', asyncHandler((req, res) => todoController.getTodoById(req, res)));

/**
 * POST /todos
 * Create a new todo
 */
router.post('/', asyncHandler((req, res) => todoController.createTodo(req, res)));

/**
 * PUT /todos/:id
 * Update a todo
 */
router.put('/:id', asyncHandler((req, res) => todoController.updateTodo(req, res)));

/**
 * DELETE /todos/:id
 * Delete a todo
 */
router.delete('/:id', asyncHandler((req, res) => todoController.deleteTodo(req, res)));

export { router as todoRouter };
