import "reflect-metadata";
import { App } from "./app";
import { Container, ContainerModule, interfaces } from "inversify";
import { TYPES } from "./types";
import { ConfigService } from "@/services/config.service";
import { IBoostrapReturn } from "@/types/boostrap.interface";
import { LoggerService } from "@/services/logger.service";
import { UserController } from "@/controllers/user/user.controller";
import { IUserController } from "@/types/user.controller.interface";
import { IUserService } from "@/types/user.service.interface";
import { UserService } from "@/services/user.service";
import { NeonService } from "@/services/neon.service";
import { IUserRepository } from "@/types/user.repository.interface";
import { UserRepository } from "@/repositories/user.repository";
import { ExceptionFilter } from "@/filters/exception.filter";
import { IMiddleware } from "@/types/middleware.interface";
import { AuthMiddleware } from "@/middleware/auth.middleware";
import { ITaskRepository } from "./types/task.repository.interface";
import { TaskRepository } from "./repositories/task.repository";
import { ITaskController } from "./types/task.controller.interface";
import { TaskController } from "./controllers/task/task.controller";
import { ITaskService } from "./types/task.service.interface";
import { TaskService } from "./services/task.service";
import { ICommentController } from "./types/comment.controller.interface";
import { CommentController } from "./controllers/comment/comment.controller";
import { ICommentRepository } from "./types/comment.repository.interface";
import { CommentRepository } from "./repositories/comment.repository";
import { ICommentService } from "./types/comment.service.interface";
import { CommentService } from "./services/comment.service";
import { IProjectRepository } from "@/types/project.repository.interface";
import { ProjectRepository } from "@/repositories/project.repository";
import { IProjectService } from "@/types/project.service.interface";
import { ProjectService } from "@/services/project.service";
import { IProjectController } from "@/types/project.controller.interface";
import { ProjectController } from "@/controllers/project/project.controller";

export const appBindings = new ContainerModule((bind: interfaces.Bind) => {
  bind<LoggerService>(TYPES.LoggerService).to(LoggerService).inSingletonScope();
  bind<ConfigService>(TYPES.ConfigService).to(ConfigService).inSingletonScope();
  bind<IUserController>(TYPES.UserController)
    .to(UserController)
    .inSingletonScope();
  bind<IUserService>(TYPES.UserService).to(UserService).inSingletonScope();
  bind<NeonService>(TYPES.NeonService).to(NeonService).inSingletonScope();
  bind<ExceptionFilter>(TYPES.ExceptionFilter).to(ExceptionFilter);
  bind<IMiddleware>(TYPES.AuthMiddleware).to(AuthMiddleware);

  bind<IUserRepository>(TYPES.UserRepository)
    .to(UserRepository)
    .inSingletonScope();

  bind<ITaskController>(TYPES.TaskController)
    .to(TaskController)
    .inSingletonScope();
  bind<ITaskRepository>(TYPES.TaskRepository)
    .to(TaskRepository)
    .inSingletonScope();
  bind<ITaskService>(TYPES.TaskService).to(TaskService).inSingletonScope();

  bind<ICommentController>(TYPES.CommentController)
    .to(CommentController)
    .inSingletonScope();
  bind<ICommentRepository>(TYPES.CommentRepository)
    .to(CommentRepository)
    .inSingletonScope();
  bind<ICommentService>(TYPES.CommentService)
    .to(CommentService)
    .inSingletonScope();

  bind<IProjectController>(TYPES.ProjectController)
    .to(ProjectController)
    .inSingletonScope();
  bind<IProjectRepository>(TYPES.ProjectRepository)
    .to(ProjectRepository)
    .inSingletonScope();
  bind<IProjectService>(TYPES.ProjectService)
    .to(ProjectService)
    .inSingletonScope();

  bind<App>(TYPES.Application).to(App);
});

async function boostrap(): Promise<IBoostrapReturn> {
  const appContainer = new Container();

  appContainer.load(appBindings);

  const app = appContainer.get<App>(TYPES.Application);
  app.appInitialize();

  return {
    app,
    appContainer,
  };
}

boostrap();
