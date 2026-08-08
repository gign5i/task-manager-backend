import { inject, injectable } from "inversify";
import { ITaskRepository } from "@/types/task.repository.interface";
import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { Task } from "@/entities/task/task.entity";
import { TYPES } from "@/types";
import { INeonService } from "@/types/neon.service.interface";
import { TaskParticipant } from "@/entities/task_participants/task-participant.entity";
import { TaskParticipantRespondDto } from "@/entities/task_participants/dto/task-participant-respond.dto";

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
    const { title, type, author, status, description, project_id, author_id } =
      task;

    const result = (await this.neonService.db`
    INSERT INTO tasks (title, description, author, status, type, project_id, author_id)
    VALUES (${title}, ${description}, ${author}, ${status}, ${type}, ${project_id}, ${author_id})
    RETURNING *
    `) as TaskRespondDto[];

    return result[0];
  }

  async editTask(id: number, task: Task): Promise<void> {
    const { title, type, description, author, status } = task;

    await this.neonService.db`
    UPDATE tasks 
    SET title=${title}, type=${type}, description=${description}, author=${author}, status=${status}
    WHERE id=${id}
    `;
  }

  async deleteTask(id: number): Promise<void> {
    await this.neonService.db`
    DELETE FROM tasks WHERE id=${id}`;
  }

  async changeStatus(id: number, status: string): Promise<void> {
    await this.neonService.db`
    UPDATE tasks
    SET status=${status}
    WHERE id=${id}
    `;
  }

  async addParticipant(info: TaskParticipant): Promise<void> {
    const { user_id, task_id } = info;

    await this.neonService.db`
    INSERT INTO task_participants (task_id, user_id)
    VALUES (${task_id}, ${user_id})
    `;
  }

  async deleteParticipant(info: TaskParticipant): Promise<void> {
    const { user_id, task_id } = info;

    await this.neonService.db`
    DELETE FROM task_participants
    WHERE task_id=${task_id} AND user_id=${user_id}
    `;
  }

  async getParticipants(taskId: number): Promise<TaskParticipantRespondDto[]> {
    return (await this.neonService.db`
    SELECT u.id, u.first_name as firstName, u.last_name as lastName, u.email
    FROM users u
    JOIN task_participants tp ON tp.user_id = u.id
    WHERE tp.task_id=${taskId}
    `) as TaskParticipantRespondDto[];
  }
}
