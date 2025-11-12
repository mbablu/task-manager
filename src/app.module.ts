import { Inject, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks./tasks..module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './tasks./entities/tasks..entity';

@Module({
  imports: [
    TasksModule,
    TypeOrmModule.forRootAsync({
      imports: [],
      inject: [],
      useFactory: () => ({
        type: 'postgres',
        // autoLoadEntities: true,
        entities:[Task],
        synchronize: true,
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: 'password',
        database: 'task-manager'
      })
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
