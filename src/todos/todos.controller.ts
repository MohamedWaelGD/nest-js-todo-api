import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TodoEntity } from './entities/todo.entity';

@Controller('api/todos')
export class TodosController {
  constructor(private readonly todoService: TodosService) {}

  @ApiOperation({ summary: 'Retrieve all todo items' })
  @ApiResponse({
    status: 200,
    description: 'List of todo items retrieved successfully.',
    type: [TodoEntity],
  })
  @Get()
  findAll() {
    return this.todoService.findAll();
  }

  @ApiOperation({ summary: 'Retrieve a todo item by ID' })
  @ApiResponse({
    status: 200,
    description: 'Todo item retrieved successfully.',
    type: TodoEntity,
  })
  @ApiResponse({
    status: 404,
    description: 'Todo item not found.',
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    const todo = this.todoService.findOne(+id);
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    return todo;
  }

  @ApiOperation({ summary: 'Create a new todo item' })
  @ApiResponse({
    status: 201,
    description: 'Todo item created successfully.',
    type: TodoEntity,
  })
  @Post()
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todoService.create(
      createTodoDto.title,
      createTodoDto.description,
    );
  }

  @ApiOperation({ summary: 'Update an existing todo item' })
  @ApiResponse({
    status: 200,
    description: 'Todo item updated successfully.',
    type: TodoEntity,
  })
  @ApiResponse({
    status: 404,
    description: 'Todo item not found.',
  })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTodoDto: CreateTodoDto) {
    const updated = this.todoService.update(+id, updateTodoDto);
    if (!updated) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    return updated;
  }

  @ApiOperation({ summary: 'Delete a todo item' })
  @ApiResponse({
    status: 200,
    description: 'Todo item deleted successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Todo item not found.',
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    const found = this.todoService.findOne(+id);
    if (!found) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    this.todoService.delete(+id);
    return { message: `Todo with ID ${id} deleted successfully` };
  }
}
