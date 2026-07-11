import { ITaskController } from "@/types/task.controller.interface";
import { BaseController } from "../base.controller";
import { inject, injectable } from "inversify";
import { TYPES } from "@/types";
import { ILoggerService } from "@/types/logger.service.interface";
import { Request, Response, NextFunction } from "express";
import { TaskDto } from "@/entities/task/dto/task.dto";
import { AuthGuard } from "@/common/auth.guard";
import { ValidatorMiddleware } from "@/middleware/validator.middleware";
import { ITaskService } from "@/types/task.service.interface";
import { HTTPError } from "@/common/http-error.class";

@injectable()
export class TaskController extends BaseController implements ITaskController {
  constructor(
    @inject(TYPES.LoggerService) private loggerService: ILoggerService,
    @inject(TYPES.TaskService) private taskService: ITaskService,
  ) {
    super(loggerService);
    this.bindRoutes([
      {
        path: "/add-task",
        method: "post",
        func: this.addNewTask,
        middlewares: [new AuthGuard(), new ValidatorMiddleware(TaskDto)],
      },
      {
        path: "/update-task/:taskId",
        method: "patch",
        func: this.updateTaskById,
        middlewares: [new AuthGuard(), new ValidatorMiddleware(TaskDto)],
      },
      {
        path: "/all",
        method: "get",
        func: this.getAllTasks,
        middlewares: [new AuthGuard()],
      },
      {
        path: "/:taskId",
        method: "get",
        func: this.getTaskById,
        middlewares: [new AuthGuard()],
      },
      {
        path: "/:taskId",
        method: "delete",
        func: this.deleteTaskById,
        middlewares: [new AuthGuard()],
      },
    ]);
  }

  async addNewTask(
    req: Request<{}, {}, TaskDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const data = req.body;

    await this.taskService.addNewTask(data);

    this.ok(res, {});
  }

  async deleteTaskById(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { taskId } = req.params;

    const id = Number(taskId);

    const existedTask = await this.taskService.getTaskById(id);

    if (!existedTask) {
      return next(
        new HTTPError(404, `Task is not exist on id: ${id}`, "deleteTaskById"),
      );
    }

    await this.taskService.deleteTaskById(Number(taskId));
    this.ok(res, {
      message: `task ${id} has been deleted`,
    });
  }

  async getAllTasks(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const result = await this.taskService.getAllTasks();

    this.ok(res, {
      data: result,
    });
  }

  async getTaskById(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { taskId } = req.params;

    const id = Number(taskId);

    const result = await this.taskService.getTaskById(id);

    if (!result) {
      return next(
        new HTTPError(404, `Task is not exist on id: ${id}`, "getTaskById"),
      );
    }

    this.ok(res, {
      data: result,
    });
  }

  async updateTaskById(
    req: Request<{ taskId: string }, {}, TaskDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const taskData = req.body;
    const { taskId } = req.params;

    const result = await this.taskService.updateTask(Number(taskId), taskData);

    this.ok(res, {
      message: `task ${taskId} has been updated`,
    });
  }
}
