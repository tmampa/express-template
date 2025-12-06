export interface CreateTodoSchema {
    title: string;
    completed?: boolean;
}

export interface UpdateTodoSchema {
    title?: string;
    completed?: boolean;
}

export interface TodoResponse {
    id: number;
    title: string;
    completed: boolean;
    createdAt: Date;
}
