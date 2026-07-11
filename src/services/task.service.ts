import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { TaskDto } from "@/entities/task/dto/task.dto";
import { Task } from "@/entities/task/task.entity";
import { TYPES } from "@/types";
import { ICommentService } from "@/types/comment.service.interface";
import { ITaskRepository } from "@/types/task.repository.interface";
import { ITaskService } from "@/types/task.service.interface";
import { inject, injectable } from "inversify";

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
    const { title, description, author, status, type } = task;

    const newTask = new Task(title, description, author, status, type);

    await this.taskRepository.addTask(newTask);
  }

  async deleteTaskById(id: number): Promise<void> {
    await this.taskRepository.deleteTask(id);
  }

  async updateTask(id: number, task: TaskDto): Promise<void> {
    const { title, description, author, status, type } = task;

    const updatedTask = new Task(title, description, author, status, type);

    await this.taskRepository.editTask(id, updatedTask);
  }
}
