import { Injectable } from '@nestjs/common';
import { Todo } from './todo.model';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];
  private nextId = 1;

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo | undefined {
    return this.todos.find((todo) => todo.id === id);
  }

  create(title: string, description?: string): Todo {
    const newTodo: Todo = {
      id: this.nextId++,
      title,
      completed: false,
      description,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, updates: Partial<Todo>): Todo | undefined {
    const todo = this.findOne(id);
    if (todo) {
      Object.assign(todo, updates);
      return todo;
    }
    return undefined;
  }

  delete(id: number): boolean {
    const index = this.todos.findIndex((todo) => todo.id === id);
    if (index !== -1) {
      this.todos.splice(index, 1);
      return true;
    }
    return false;
  }
}
