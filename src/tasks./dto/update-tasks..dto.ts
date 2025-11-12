import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-tasks..dto';
import { IsInt, IsNotEmpty } from 'class-validator';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {

}
