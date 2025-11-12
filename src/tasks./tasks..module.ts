import { Module } from '@nestjs/common';
import { TasksService } from './tasks..service';
import { TasksController } from './tasks..controller';
import { Task } from './entities/tasks..entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [TasksController],
  providers: [TasksService],
  exports: [TasksService],
  imports: [
    TypeOrmModule.forFeature([Task])
  ],
})
export class TasksModule {}
