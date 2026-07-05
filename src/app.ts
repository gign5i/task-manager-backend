import express, { Application } from "express";
import { Server } from "http";
import { inject, injectable } from "inversify";
import { ILoggerService } from "@/types/logger.service.interface";
import { TYPES } from "@/types";
import { json } from "body-parser";
import { IUserController } from "@/types/user.controller.interface";
import { UserController } from "@/controllers/user/user.controller";

const PORT = 3005;

@injectable()
export class App {
  app: Application;
  port: number;
  server: Server;

  constructor(
    @inject(TYPES.LoggerService) private logger: ILoggerService,
    @inject(TYPES.UserController) private userController: UserController,
  ) {
    this.app = express();
    this.port = PORT;
  }

  useMiddleware(): void {
    this.app.use(json());
  }

  useRoutes(): void {
    this.app.use("/users", this.userController.router);
  }

  public appInitialize(): void {
    this.useMiddleware();
    this.useRoutes();
    this.server = this.app.listen(this.port);
    this.logger.log(`Server listening on port: ${this.port}`);
  }
}
