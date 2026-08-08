import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { TaskDto } from "@/entities/task/dto/task.dto";
import { TaskParticipantDto } from "@/entities/task_participants/dto/task-participant.dto";
import { TaskParticipantRespondDto } from "@/entities/task_participants/dto/task-participant-respond.dto";

export interface ITaskService {
  getTaskById(id: number): Promise<TaskRespondDto | null>;
  getAllTasks(): Promise<TaskRespondDto[] | null>;
  deleteTaskById(id: number): Promise<void>;
  addNewTask(task: TaskDto): Promise<void>;
  updateTask(id: number, task: TaskDto): Promise<void>;
  changeStatus(id: number, status: string): Promise<void>;
  addParticipant(info: TaskParticipantDto): Promise<void>;
  getParticipants(taskId: number): Promise<TaskParticipantRespondDto[] | null>;
  deleteParticipant(info: TaskParticipantDto): Promise<void>;
}
