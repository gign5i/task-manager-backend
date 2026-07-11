import { inject, injectable } from "inversify";
import { ITaskRepository } from "@/types/task.repository.interface";
import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { Task } from "@/entities/task/task.entity";
import { TYPES } from "@/types";
import { INeonService } from "@/types/neon.service.interface";

@injectable()
export class TaskRepository implements ITaskRepository {
  constructor(
    @inject(TYPES.NeonService) private readonly neonService: INeonService,
  ) {}

  async getAll(): Promise<TaskRespondDto[]> {
    return (await this.neonService.db`
    SELECT * FROM tasks
    `) as TaskRespondDto[];
  }

  async getOne(id: number): Promise<TaskRespondDto> {
    const result = (await this.neonService.db`
    SELECT * FROM tasks
    WHERE id=${id}
    `) as TaskRespondDto[];

    return result[0];
  }

  async addTask(task: Task): Promise<TaskRespondDto> {
    const { title, type, author, status, description } = task;

    const result = (await this.neonService.db`
    INSERT INTO tasks (title, description, author, status, type)
    VALUES (${title}, ${description}, ${author}, ${status}, ${type})
    RETURNING *
    `) as TaskRespondDto[];

    return result[0];
  }

  async editTask(id: number, task: Task): Promise<void> {
    const { title, type, description, author, status, } = task;

    await this.neonService.db`
    UPDATE tasks 
    SET title=${title}, type=${type}, description=${description}, author=${author}, status=${status}
    WHERE id=${id}
    `
  }

  async deleteTask(id: number): Promise<void> {
    await this.neonService.db`
    DELETE FROM tasks WHERE id=${id}`
  }
}
