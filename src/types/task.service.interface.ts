import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { TaskDto } from "@/entities/task/dto/task.dto";
import { Task } from "@/entities/task/task.entity";

export interface ITaskService {
  getTaskById(id: number) : Promise<TaskRespondDto | null>
  getAllTasks(): Promise<TaskRespondDto[] | null>
  deleteTaskById(id: number): Promise<void>
  addNewTask(task: TaskDto): Promise<void>
  updateTask(id: number, task: TaskDto): Promise<void>
}