import express, { Application } from "express";
import { Server } from "http";
import { inject, injectable } from "inversify";
import { ILoggerService } from "@/types/logger.service.interface";
import { TYPES } from "@/types";
import { json } from "body-parser";
import { UserController } from "@/controllers/user/user.controller";
import { IConfigService } from "@/types/config.service.interface";
import { INeonService } from "@/types/neon.service.interface";
import { IExceptionFilter } from "@/types/exception.filter.interface";
import cookieParser from "cookie-parser";
import cors from "cors";
import { IMiddleware } from "@/types/middleware.interface";
import { TaskController } from "./controllers/task/task.controller";
import { CommentController } from "./controllers/comment/comment.controller";
import { ProjectController } from "@/controllers/project/project.controller";

@injectable()
export class App {
  app: Application;
  port: number;
  server: Server;

  constructor(
    @inject(TYPES.LoggerService) private logger: ILoggerService,
    @inject(TYPES.UserController) private userController: UserController,
    @inject(TYPES.TaskController) private taskController: TaskController,
    @inject(TYPES.CommentController)
    private commentController: CommentController,
    @inject(TYPES.ProjectController)
    private projectController: ProjectController,
    @inject(TYPES.ConfigService) private configService: IConfigService,
    @inject(TYPES.ExceptionFilter) private exceptionFilter: IExceptionFilter,
    @inject(TYPES.AuthMiddleware) private authMiddleware: IMiddleware,
    @inject(TYPES.NeonService) private neonService: INeonService,
  ) {
    this.app = express();
    this.port = Number(this.configService.get("PORT")) ?? 3005;
  }

  useExceptionFilter() {
    this.app.use(this.exceptionFilter.catch.bind(this.exceptionFilter));
  }

  useMiddleware(): void {
    this.app.use(json());
    const authMiddleWare = this.authMiddleware.execute.bind(
      this.authMiddleware,
    );

    this.app.use(authMiddleWare);
  }

  useRoutes(): void {
    this.app.use("/api/project", this.projectController.router);
    this.app.use("/api/comment", this.commentController.router);
    this.app.use("/api/task", this.taskController.router);
    this.app.use("/api/users", this.userController.router);
  }

  useCookies(): void {
    this.app.use(cookieParser());
  }

  useCors(): void {
    this.app.use(
      cors({
        origin: "http://localhost:3000",
        credentials: true,
      }),
    );
  }

  public appInitialize(): void {
    this.neonService.initDB();
    this.useCors();
    this.useCookies();
    this.useMiddleware();
    this.useRoutes();
    this.useExceptionFilter();
    this.server = this.app.listen(this.port);
    this.logger.log(`Server listening on port: ${this.port}`);
  }
}
