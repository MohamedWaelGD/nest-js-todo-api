import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateTodoDto {
  @ApiProperty({ description: 'Title of the todo item' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'Description of the todo item', required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
