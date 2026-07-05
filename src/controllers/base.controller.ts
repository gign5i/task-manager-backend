import { injectable } from "inversify";
import { Router, Response } from "express";
import { IControllerRoute, TExpressReturn } from "@/types/route.interface";
import { ILoggerService } from "@/types/logger.service.interface";

@injectable()
export class BaseController {
  private readonly _router: Router;
  constructor(protected logger: ILoggerService) {
    this._router = Router();
  }

  get router(): Router {
    return this._router;
  }

  public send<T>(res: Response, code: number, message: T): TExpressReturn {
    res.type("application/json");
    return res.status(code).send(message);
  }

  public ok<T>(res: Response, message: T): TExpressReturn {
    return this.send<T>(res, 200, message);
  }

  public created(res: Response): TExpressReturn {
    return res.sendStatus(201);
  }

  protected bindRoutes(routes: IControllerRoute[]) {
    routes.forEach((route) => {
      this.logger.log(`[${route.method}]: ${route.path}`);
      const middlewares = route.middlewares.map((middleware) =>
        middleware.execute.bind(middleware),
      );
      const handler = route.func.bind(this);
      const pipline = middlewares ? [...middlewares, handler] : handler;
      this.router[route.method](route.path, pipline);
    });
  }
}
