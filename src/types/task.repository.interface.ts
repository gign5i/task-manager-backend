import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { Task } from "@/entities/task/task.entity";
import { TaskParticipant } from "@/entities/task_participants/task-participant.entity";
import { TaskParticipantRespondDto } from "@/entities/task_participants/dto/task-participant-respond.dto";

export interface ITaskRepository {
  getAll(): Promise<TaskRespondDto[]>;
  getOne(id: number): Promise<TaskRespondDto>;
  addTask(task: Task): Promise<TaskRespondDto>;
  deleteTask(id: number): Promise<void>;
  editTask(id: number, task: Task): Promise<void>;
  changeStatus(id: number, status: string): Promise<void>;
  addParticipant(info: TaskParticipant): Promise<void>;
  getParticipants(taskId: number): Promise<TaskParticipantRespondDto[]>;
  deleteParticipant(info: TaskParticipant): Promise<void>;
}
