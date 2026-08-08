import { ProjectDto } from "@/entities/project/dto/project.dto";
import { NextFunction, Request, Response } from "express";

export interface IProjectController {
  getAll(req: Request, res: Response, next: NextFunction): Promise<void>;
  addProject(
    req: Request<{}, {}, ProjectDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  deleteProject(
    req: Request<{ id: number }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
}
