import { TaskDto } from "@/entities/task/dto/task.dto";
import { NextFunction, Request, Response } from "express";
import { TaskStatusDto } from "@/entities/task/dto/task.status.dto";
import { TaskParticipant } from "@/entities/task_participants/task-participant.entity";
import { TaskRespondDto } from "@/entities/task/dto/task-respond.dto";
import { TaskParticipantDto } from "@/entities/task_participants/dto/task-participant.dto";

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
  changeStatus(
    req: Request<{ taskId: string }, {}, TaskStatusDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  addParticipant(
    req: Request<{}, {}, TaskParticipantDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  getParticipants(
    req: Request<{ taskId: number }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  deleteParticipant(
    req: Request<{}, {}, TaskParticipantDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
}
