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
import { TaskStatusDto } from "@/entities/task/dto/task.status.dto";
import { TaskParticipantDto } from "@/entities/task_participants/dto/task-participant.dto";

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
        path: "/update/:taskId",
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
      {
        path: "/change-status/:taskId",
        method: "patch",
        func: this.changeStatus,
        middlewares: [new AuthGuard(), new ValidatorMiddleware(TaskStatusDto)],
      },
      {
        path: "/participant/",
        method: "post",
        func: this.addParticipant,
        middlewares: [
          /*new AuthGuard(),*/
          new ValidatorMiddleware(TaskParticipantDto),
        ],
      },
      {
        path: "/participant/",
        method: "delete",
        func: this.deleteParticipant,
        middlewares: [
          /*new AuthGuard(),*/
          new ValidatorMiddleware(TaskParticipantDto),
        ],
      },
      {
        path: "/participant/:taskId",
        method: "get",
        func: this.getParticipants,
        middlewares: [/*new AuthGuard(),*/],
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

  async changeStatus(
    req: Request<{ taskId: string }, {}, TaskStatusDto>,
    res: Response,
    next: NextFunction,
  ) {
    const { taskId } = req.params;
    const { status } = req.body;

    await this.taskService.changeStatus(Number(taskId), status);

    this.ok(res, {
      message: `status has been updated to the task ${taskId}`,
    });
  }

  async addParticipant(
    req: Request<{}, {}, TaskParticipantDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const info = req.body;

    await this.taskService.addParticipant(info);

    this.ok(res, {
      message: `Participant with id:${info.user_id} has been added to the task with id:${info.task_id}`,
    });
  }

  async deleteParticipant(
    req: Request<{}, {}, TaskParticipantDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const info = req.body;

    await this.taskService.deleteParticipant(info);

    this.ok(res, {
      message: `Participant with id:${info.user_id} has been deleted from the task with id:${info.task_id}`,
    });
  }

  async getParticipants(
    req: Request<{ taskId: number }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { taskId } = req.params;

    const paramValue = Number(taskId);

    const result = await this.taskService.getParticipants(paramValue);

    this.ok(res, {
      data: result,
    });
  }
}
