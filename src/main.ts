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

export const appBindings = new ContainerModule((bind: interfaces.Bind) => {
  bind<LoggerService>(TYPES.LoggerService).to(LoggerService).inSingletonScope();
  bind<ConfigService>(TYPES.ConfigService).to(ConfigService).inSingletonScope();
  bind<IUserController>(TYPES.UserController).to(UserController);
  bind<IUserService>(TYPES.UserService).to(UserService);
  bind<NeonService>(TYPES.NeonService).to(NeonService);
  bind<ExceptionFilter>(TYPES.ExceptionFilter).to(ExceptionFilter);
  bind<IMiddleware>(TYPES.AuthMiddleware).to(AuthMiddleware);
  bind<ITaskController>(TYPES.TaskController).to(TaskController).inSingletonScope();
  bind<IUserRepository>(TYPES.UserRepository)
    .to(UserRepository)
    .inSingletonScope();
  bind<ITaskRepository>(TYPES.TaskRepository)
    .to(TaskRepository)
    .inSingletonScope();
  bind<ITaskService>(TYPES.TaskService).to(TaskService).inSingletonScope();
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
