import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-tasks..dto';
import { UpdateTaskDto } from './dto/update-tasks..dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entities/tasks..entity';
import { Repository } from 'typeorm';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ){
  }




  public async create(createTaskDto: CreateTaskDto) {
    let task = this.taskRepository.create(createTaskDto);
    console.log("🚀 ~ TasksService ~ create ~ task:", task)
    return await this.taskRepository.save(task)
  }

  public async findAll() {
    return await this.taskRepository.find()
  }

  public async findOne(id: number) {
    return await this.taskRepository.findOneBy({id})
  }

  public async update(id: number, updateTaskDto: UpdateTaskDto) {
    // let task = await this.taskRepository.findOneBy({id})
    // if (!task) throw new NotFoundException(`Task with id ${id} not found`);

    // task.title = updateTaskDto.title ?? task.title;
    // task.description = updateTaskDto.description ?? task.description;
    // task.status = updateTaskDto.description ?? task.status;
    const task = await this.taskRepository.preload({
      id, ...updateTaskDto
    })
    if (!task) throw new NotFoundException(`Task with id ${id} not found`);

    return await this.taskRepository.save(task);
  }

  public async remove(id: number) {
    await this.taskRepository.delete(id)
    return {deleted: true}
  }
}
