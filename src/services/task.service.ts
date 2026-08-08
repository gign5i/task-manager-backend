import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { TaskDto } from "@/entities/task/dto/task.dto";
import { Task } from "@/entities/task/task.entity";
import { TYPES } from "@/types";
import { ICommentService } from "@/types/comment.service.interface";
import { ITaskRepository } from "@/types/task.repository.interface";
import { ITaskService } from "@/types/task.service.interface";
import { inject, injectable } from "inversify";
import { TaskParticipantDto } from "@/entities/task_participants/dto/task-participant.dto";
import { TaskParticipant } from "@/entities/task_participants/task-participant.entity";
import { TaskParticipantRespondDto } from "@/entities/task_participants/dto/task-participant-respond.dto";

@injectable()
export class TaskService implements ITaskService {
  constructor(
    @inject(TYPES.TaskRepository) private taskRepository: ITaskRepository,
    @inject(TYPES.CommentService) private commentService: ICommentService,
  ) {}

  async getTaskById(id: number): Promise<TaskRespondDto | null> {
    const task = await this.taskRepository.getOne(id);

    if (!task) return null;
    const taskComments = await this.commentService.getAll(id);

    return {
      ...task,
      comments: taskComments?.length ? taskComments : [],
    };
  }

  async getAllTasks(): Promise<TaskRespondDto[] | null> {
    const result = await this.taskRepository.getAll();

    return result;
  }

  async addNewTask(task: TaskDto): Promise<void> {
    const { title, description, author, status, type, author_id, project_id } =
      task;

    const newTask = new Task(
      title,
      description,
      author,
      status,
      type,
      author_id,
      project_id,
    );

    await this.taskRepository.addTask(newTask);
  }

  async deleteTaskById(id: number): Promise<void> {
    await this.taskRepository.deleteTask(id);
  }

  async updateTask(id: number, task: TaskDto): Promise<void> {
    const { title, description, author, status, type, author_id, project_id } =
      task;

    const updatedTask = new Task(
      title,
      description,
      author,
      status,
      type,
      author_id,
      project_id,
    );

    await this.taskRepository.editTask(id, updatedTask);
  }

  async changeStatus(id: number, status: string): Promise<void> {
    await this.taskRepository.changeStatus(id, status);
  }

  async addParticipant(info: TaskParticipantDto): Promise<void> {
    const { task_id, user_id } = info;

    const newParticipant = new TaskParticipant(task_id, user_id);

    await this.taskRepository.addParticipant(newParticipant);
  }

  async deleteParticipant(info: TaskParticipantDto): Promise<void> {
    const { task_id, user_id } = info;

    const currentParticipant = new TaskParticipant(task_id, user_id);

    await this.taskRepository.deleteParticipant(currentParticipant);
  }

  async getParticipants(
    taskId: number,
  ): Promise<TaskParticipantRespondDto[] | null> {
    return await this.taskRepository.getParticipants(taskId);
  }
}
