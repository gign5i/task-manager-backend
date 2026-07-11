import { TaskDto } from "@/entities/task/dto/task.dto";
import { NextFunction, Request, Response } from "express";

export interface ITaskController {
  getAllTasks(req: Request, res: Response, next: NextFunction): Promise<void>;
  getTaskById(req: Request, res: Response, next: NextFunction): Promise<void>;
  deleteTaskById(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  updateTaskById(
    req: Request<{ taskId: string }, {}, TaskDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  addNewTask(req: Request, res: Response, next: NextFunction): Promise<void>;
}
