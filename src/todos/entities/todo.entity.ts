import { ApiProperty } from '@nestjs/swagger';

export class TodoEntity {
  @ApiProperty({
    example: 1,
    description: 'Unique identifier of the todo item',
  })
  id: number;

  @ApiProperty({ example: 'Buy groceries', description: 'Title of the todo' })
  title: string;

  @ApiProperty({
    example: 'Milk, eggs, and bread',
    description: 'Detailed description of the todo',
  })
  description?: string;

  @ApiProperty({ example: false, description: 'Whether the todo is completed' })
  completed: boolean;
}
