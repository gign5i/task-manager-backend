import { BaseController } from "@/controllers/base.controller";
import { IProjectController } from "@/types/project.controller.interface";
import { inject, injectable } from "inversify";
import { TYPES } from "@/types";
import { IProjectService } from "@/types/project.service.interface";
import { ILoggerService } from "@/types/logger.service.interface";
import { ProjectDto } from "@/entities/project/dto/project.dto";
import { ValidatorMiddleware } from "@/middleware/validator.middleware";
import { NextFunction, Request, Response } from "express";

@injectable()
export class ProjectController
  extends BaseController
  implements IProjectController
{
  constructor(
    @inject(TYPES.ProjectService)
    private readonly projectService: IProjectService,
    @inject(TYPES.LoggerService) private readonly loggerService: ILoggerService,
  ) {
    super(loggerService);
    this.bindRoutes([
      {
        path: "/all",
        method: "get",
        func: this.getAll,
        middlewares: [],
      },
      {
        path: "/add",
        method: "post",
        func: this.addProject,
        middlewares: [new ValidatorMiddleware(ProjectDto)],
      },
      {
        path: "/:id",
        method: "delete",
        func: this.deleteProject,
        middlewares: [],
      },
    ]);
  }

  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    const result = await this.projectService.getAll();

    this.ok(res, {
      data: result,
    });
  }

  async addProject(
    req: Request<{}, {}, ProjectDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const info = req.body;

    await this.projectService.addProject(info);

    this.ok(res, {
      message: "Project added successfully",
    });
  }

  async deleteProject(
    req: Request<{ id: number }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { id } = req.params;

    await this.projectService.deleteProject(id);
  }
}
