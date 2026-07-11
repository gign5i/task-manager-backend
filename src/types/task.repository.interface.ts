import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { TaskDto } from "@/entities/task/dto/task.dto";
import { Task } from "@/entities/task/task.entity";

export interface ITaskRepository {
  getAll(): Promise<TaskRespondDto[]>;
  getOne(id: number): Promise<TaskRespondDto>;
  addTask(task: Task): Promise<TaskRespondDto>;
  deleteTask(id: number): Promise<void>;
  editTask(id: number, task: Task): Promise<void>;
}
